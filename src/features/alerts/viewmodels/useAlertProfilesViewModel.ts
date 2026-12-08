import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import { deleteAlertProfile, getAllAlertProfiles, setActiveAlertProfile } from '../repositories/alertProfileRepository';
import type { AlertProfile } from '../types';

export function useAlertProfilesViewModel() {
  const [profiles, setProfiles] = useState<AlertProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const refresh = useCallback(async () => {
    try {
      setProfiles(await getAllAlertProfiles());
      setMessage(null);
    } catch {
      setMessage('Could not load your alert profiles. Close the app and open it again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh]),
  );

  async function activate(id: number) {
    try {
      await setActiveAlertProfile(id);
      await refresh();
    } catch {
      setMessage('Could not switch the profile. Try again.');
    }
  }

  async function remove(id: number) {
    setDeletingId(null);
    try {
      await deleteAlertProfile(id);
      await refresh();
    } catch {
      setMessage('Could not delete the profile. Try again.');
    }
  }

  const activeProfile = profiles.find((profile) => profile.isActive) ?? null;

  return {
    profiles,
    activeProfile,
    loading,
    message,
    deletingId,
    activate,
    remove,
    askDelete: (id: number) => setDeletingId(id),
    cancelDelete: () => setDeletingId(null),
  };
}

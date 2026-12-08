import AsyncStorage from '@react-native-async-storage/async-storage';

import { getDatabase } from '@/db/database';

import { DEFAULT_PROFILES } from '../data';
import type { AlertProfile, AlertProfileInput, SoundPattern } from '../types';

const SEEDED_KEY = 'hearme.alertProfiles.seeded';

type AlertProfileRow = {
  id: number;
  label: string;
  color: string;
  vibration_pattern: string;
  sound_pattern: string;
  threshold: number;
  is_active: number;
  created_at: number;
};

let tableReady: Promise<void> | null = null;

function parsePattern(text: string): number[] {
  try {
    const parsed = JSON.parse(text);
    if (!Array.isArray(parsed)) return [];
    const notNumbers = parsed.filter((n) => typeof n !== 'number');
    return notNumbers.length === 0 ? parsed : [];
  } catch {
    return [];
  }
}

function toAlertProfile(row: AlertProfileRow): AlertProfile {
  return {
    id: row.id,
    label: row.label,
    color: row.color,
    vibrationPattern: parsePattern(row.vibration_pattern),
    soundPattern: row.sound_pattern as SoundPattern,
    threshold: row.threshold,
    isActive: row.is_active === 1,
  };
}

async function prepareTable(): Promise<void> {
  const db = await getDatabase();
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS alert_profiles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      label TEXT NOT NULL UNIQUE,
      color TEXT NOT NULL,
      vibration_pattern TEXT NOT NULL,
      sound_pattern TEXT NOT NULL,
      threshold INTEGER NOT NULL,
      is_active INTEGER NOT NULL DEFAULT 0,
      created_at INTEGER NOT NULL
    );
  `);
  if (await AsyncStorage.getItem(SEEDED_KEY)) return;
  const now = Date.now();
  await db.withTransactionAsync(async () => {
    for (let index = 0; index < DEFAULT_PROFILES.length; index++) {
      const profile = DEFAULT_PROFILES[index];
      await db.runAsync(
        `INSERT OR IGNORE INTO alert_profiles
         (label, color, vibration_pattern, sound_pattern, threshold, is_active, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          profile.label,
          profile.color,
          JSON.stringify(profile.vibrationPattern),
          profile.soundPattern,
          profile.threshold,
          index === 0 ? 1 : 0,
          now + index,
        ],
      );
    }
  });
  await AsyncStorage.setItem(SEEDED_KEY, 'true');
}

async function openTable() {
  const db = await getDatabase();
  if (!tableReady) {
    tableReady = prepareTable().catch((error) => {
      tableReady = null;
      throw error;
    });
  }
  await tableReady;
  return db;
}

export async function getAllAlertProfiles(): Promise<AlertProfile[]> {
  const db = await openTable();
  const rows = await db.getAllAsync<AlertProfileRow>(
    'SELECT * FROM alert_profiles ORDER BY is_active DESC, created_at ASC',
  );
  return rows.map(toAlertProfile);
}

export async function getAlertProfileById(id: number): Promise<AlertProfile | null> {
  const db = await openTable();
  const row = await db.getFirstAsync<AlertProfileRow>('SELECT * FROM alert_profiles WHERE id = ?', [id]);
  return row ? toAlertProfile(row) : null;
}

export async function getActiveAlertProfile(): Promise<AlertProfile | null> {
  const db = await openTable();
  const row = await db.getFirstAsync<AlertProfileRow>(
    'SELECT * FROM alert_profiles ORDER BY is_active DESC, created_at ASC LIMIT 1',
  );
  return row ? toAlertProfile(row) : null;
}

export async function addAlertProfile(input: AlertProfileInput): Promise<void> {
  const db = await openTable();
  const count = await db.getFirstAsync<{ total: number }>('SELECT COUNT(*) AS total FROM alert_profiles');
  await db.runAsync(
    `INSERT INTO alert_profiles
     (label, color, vibration_pattern, sound_pattern, threshold, is_active, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      input.label.trim(),
      input.color,
      JSON.stringify(input.vibrationPattern),
      input.soundPattern,
      input.threshold,
      (count?.total ?? 0) === 0 ? 1 : 0,
      Date.now(),
    ],
  );
}

export async function updateAlertProfile(id: number, input: AlertProfileInput): Promise<void> {
  const db = await openTable();
  await db.runAsync(
    `UPDATE alert_profiles
     SET label = ?, color = ?, vibration_pattern = ?, sound_pattern = ?, threshold = ?
     WHERE id = ?`,
    [input.label.trim(), input.color, JSON.stringify(input.vibrationPattern), input.soundPattern, input.threshold, id],
  );
}

export async function setActiveAlertProfile(id: number): Promise<void> {
  const db = await openTable();
  await db.withTransactionAsync(async () => {
    await db.runAsync('UPDATE alert_profiles SET is_active = 0');
    await db.runAsync('UPDATE alert_profiles SET is_active = 1 WHERE id = ?', [id]);
  });
}

export async function deleteAlertProfile(id: number): Promise<void> {
  const db = await openTable();
  await db.withTransactionAsync(async () => {
    await db.runAsync('DELETE FROM alert_profiles WHERE id = ?', [id]);
    const active = await db.getFirstAsync<{ id: number }>('SELECT id FROM alert_profiles WHERE is_active = 1');
    if (!active) {
      await db.runAsync(
        'UPDATE alert_profiles SET is_active = 1 WHERE id = (SELECT id FROM alert_profiles ORDER BY created_at ASC LIMIT 1)',
      );
    }
  });
}

import * as SQLite from "expo-sqlite";

const SCHEMA_VERSION = 1;

let databasePromise: Promise<SQLite.SQLiteDatabase> | null = null;

// One shared connection for the whole app.
export function getDatabase(): Promise<SQLite.SQLiteDatabase> {
  if (!databasePromise) {
    databasePromise = openAndPrepare();
  }
  return databasePromise;
}

async function openAndPrepare(): Promise<SQLite.SQLiteDatabase> {
  const db = await SQLite.openDatabaseAsync("hearme.db");
  await db.execAsync("PRAGMA foreign_keys = ON;");

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS scenarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      icon TEXT NOT NULL,
      is_default INTEGER NOT NULL DEFAULT 0,
      created_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS phrases (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      text TEXT NOT NULL,
      scenario_id INTEGER NOT NULL,
      is_favorite INTEGER NOT NULL DEFAULT 0,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL,
      FOREIGN KEY (scenario_id) REFERENCES scenarios(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS translation_cache (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      source_text TEXT NOT NULL,
      target_lang TEXT NOT NULL,
      translated_text TEXT NOT NULL,
      created_at INTEGER NOT NULL,
      UNIQUE (source_text, target_lang)
    );
  `);

  const row = await db.getFirstAsync<{ user_version: number }>(
    "PRAGMA user_version",
  );
  if ((row?.user_version ?? 0) < SCHEMA_VERSION) {
    await seedDefaults(db);
    await db.execAsync(`PRAGMA user_version = ${SCHEMA_VERSION};`);
  }

  return db;
}

const DEFAULT_SCENARIOS = [
  { name: "Restaurant", icon: "🍽️" },
  { name: "Transportation", icon: "🚌" },
  { name: "Doctor", icon: "🩺" },
];

const DEFAULT_PHRASES = [
  { scenario: "Restaurant", text: "A table for two, please." },
  { scenario: "Restaurant", text: "Does this dish contain nuts?" },
  { scenario: "Restaurant", text: "Can I have the bill, please?" },
  { scenario: "Transportation", text: "Where is the nearest station?" },
  { scenario: "Transportation", text: "Please tell me when we arrive." },
  { scenario: "Doctor", text: "I am deaf. Please write down your questions." },
  { scenario: "Doctor", text: "Can you explain the treatment in writing?" },
];

// Runs once, the first time the app creates the database.
async function seedDefaults(db: SQLite.SQLiteDatabase): Promise<void> {
  const now = Date.now();

  for (const scenario of DEFAULT_SCENARIOS) {
    await db.runAsync(
      "INSERT OR IGNORE INTO scenarios (name, icon, is_default, created_at) VALUES (?, ?, 1, ?)",
      [scenario.name, scenario.icon, now],
    );
  }

  for (const phrase of DEFAULT_PHRASES) {
    await db.runAsync(
      `INSERT INTO phrases (text, scenario_id, is_favorite, created_at, updated_at)
       VALUES (?, (SELECT id FROM scenarios WHERE name = ?), 0, ?, ?)`,
      [phrase.text, phrase.scenario, now, now],
    );
  }
}

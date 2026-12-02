import { getDatabase } from "@/db/database";

import type { Phrase, PhraseInput } from "../types";

// A row exactly as SQLite stores it (snake_case, 0/1 for booleans).
type PhraseRow = {
  id: number;
  text: string;
  scenario_id: number;
  is_favorite: number;
  created_at: number;
  updated_at: number;
};

function toPhrase(row: PhraseRow): Phrase {
  return {
    id: row.id,
    text: row.text,
    scenarioId: row.scenario_id,
    isFavorite: row.is_favorite === 1,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

// Favorites first, then newest first.
const ORDER = "ORDER BY is_favorite DESC, created_at DESC";

export async function getAllPhrases(): Promise<Phrase[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<PhraseRow>(
    `SELECT * FROM phrases ${ORDER}`,
  );
  return rows.map(toPhrase);
}

export async function getPhrasesByScenario(
  scenarioId: number,
): Promise<Phrase[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<PhraseRow>(
    `SELECT * FROM phrases WHERE scenario_id = ? ${ORDER}`,
    [scenarioId],
  );
  return rows.map(toPhrase);
}

export async function searchPhrases(query: string): Promise<Phrase[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<PhraseRow>(
    `SELECT * FROM phrases WHERE text LIKE ? ${ORDER}`,
    [`%${query.trim()}%`],
  );
  return rows.map(toPhrase);
}

export async function addPhrase(input: PhraseInput): Promise<Phrase> {
  const db = await getDatabase();
  const now = Date.now();
  const result = await db.runAsync(
    `INSERT INTO phrases (text, scenario_id, is_favorite, created_at, updated_at)
     VALUES (?, ?, 0, ?, ?)`,
    [input.text.trim(), input.scenarioId, now, now],
  );
  const row = await db.getFirstAsync<PhraseRow>(
    "SELECT * FROM phrases WHERE id = ?",
    [result.lastInsertRowId],
  );
  if (!row) {
    throw new Error("The phrase was saved but could not be read back.");
  }
  return toPhrase(row);
}

export async function updatePhrase(
  id: number,
  input: PhraseInput,
): Promise<void> {
  const db = await getDatabase();
  await db.runAsync(
    "UPDATE phrases SET text = ?, scenario_id = ?, updated_at = ? WHERE id = ?",
    [input.text.trim(), input.scenarioId, Date.now(), id],
  );
}

export async function setFavorite(
  id: number,
  isFavorite: boolean,
): Promise<void> {
  const db = await getDatabase();
  await db.runAsync("UPDATE phrases SET is_favorite = ? WHERE id = ?", [
    isFavorite ? 1 : 0,
    id,
  ]);
}

export async function deletePhrase(id: number): Promise<void> {
  const db = await getDatabase();
  await db.runAsync("DELETE FROM phrases WHERE id = ?", [id]);
}

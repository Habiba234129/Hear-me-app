import { getDatabase } from "@/db/database";

import type { Scenario } from "../types";

type ScenarioRow = {
  id: number;
  name: string;
  icon: string;
  is_default: number;
  created_at: number;
};

function toScenario(row: ScenarioRow): Scenario {
  return {
    id: row.id,
    name: row.name,
    icon: row.icon,
    isDefault: row.is_default === 1,
    createdAt: row.created_at,
  };
}

// Built-in scenarios first, then your own, alphabetical within each group.
export async function getAllScenarios(): Promise<Scenario[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<ScenarioRow>(
    "SELECT * FROM scenarios ORDER BY is_default DESC, name ASC",
  );
  return rows.map(toScenario);
}
export type ScenarioInput = { name: string; icon: string };

export async function getScenarioById(id: number): Promise<Scenario | null> {
  const db = await getDatabase();
  const row = await db.getFirstAsync<ScenarioRow>(
    "SELECT * FROM scenarios WHERE id = ?",
    [id],
  );
  return row ? toScenario(row) : null;
}

// How many phrases each scenario holds, as { scenarioId: count }.
export async function getPhraseCounts(): Promise<Record<number, number>> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<{ scenario_id: number; total: number }>(
    "SELECT scenario_id, COUNT(*) AS total FROM phrases GROUP BY scenario_id",
  );
  const counts: Record<number, number> = {};
  for (const row of rows) {
    counts[row.scenario_id] = row.total;
  }
  return counts;
}

export async function addScenario(input: ScenarioInput): Promise<Scenario> {
  const db = await getDatabase();
  const result = await db.runAsync(
    "INSERT INTO scenarios (name, icon, is_default, created_at) VALUES (?, ?, 0, ?)",
    [input.name.trim(), input.icon, Date.now()],
  );
  const created = await getScenarioById(result.lastInsertRowId);
  if (!created) {
    throw new Error("The scenario was saved but could not be read back.");
  }
  return created;
}

// Built-in scenarios (is_default = 1) can never be changed or deleted.
export async function updateScenario(
  id: number,
  input: ScenarioInput,
): Promise<void> {
  const db = await getDatabase();
  await db.runAsync(
    "UPDATE scenarios SET name = ?, icon = ? WHERE id = ? AND is_default = 0",
    [input.name.trim(), input.icon, id],
  );
}

// Deleting a scenario also deletes its phrases (ON DELETE CASCADE in the table).
export async function deleteScenario(id: number): Promise<void> {
  const db = await getDatabase();
  await db.runAsync("DELETE FROM scenarios WHERE id = ? AND is_default = 0", [
    id,
  ]);
}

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

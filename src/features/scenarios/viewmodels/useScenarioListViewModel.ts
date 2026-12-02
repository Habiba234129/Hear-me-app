import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";

import {
    getAllScenarios,
    getPhraseCounts,
} from "../repositories/scenarioRepository";
import type { Scenario } from "../types";

export type ScenarioListItem = Scenario & { phraseCount: number };

export function useScenarioListViewModel() {
  const [items, setItems] = useState<ScenarioListItem[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const [scenarios, counts] = await Promise.all([
        getAllScenarios(),
        getPhraseCounts(),
      ]);
      setItems(
        scenarios.map((s) => ({ ...s, phraseCount: counts[s.id] ?? 0 })),
      );
      setMessage(null);
    } catch {
      setMessage("Could not load scenarios. Close the app and open it again.");
    } finally {
      setLoading(false);
    }
  }, []);

  // Runs every time the screen comes into view, so the list is fresh
  // after you create, edit or delete a scenario and come back.
  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  return {
    builtIn: items.filter((item) => item.isDefault),
    custom: items.filter((item) => !item.isDefault),
    message,
    loading,
  };
}

import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";

import { getPhrasesByScenario } from "@/features/phrases/repositories/phraseRepository";
import type { Phrase } from "@/features/phrases/types";

import {
    deleteScenario,
    getScenarioById,
} from "../repositories/scenarioRepository";
import type { Scenario } from "../types";

export function useScenarioDetailViewModel(scenarioId: number) {
  const [scenario, setScenario] = useState<Scenario | null>(null);
  const [phrases, setPhrases] = useState<Phrase[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const [found, list] = await Promise.all([
        getScenarioById(scenarioId),
        getPhrasesByScenario(scenarioId),
      ]);
      setScenario(found);
      setPhrases(list);
      setMessage(null);
    } catch {
      setMessage("Could not load this scenario. Go back and try again.");
    } finally {
      setLoading(false);
    }
  }, [scenarioId]);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  // Built-in scenarios can't be edited or deleted.
  const canModify = scenario !== null && !scenario.isDefault;

  // Returns true when the scenario was deleted.
  async function remove(): Promise<boolean> {
    if (!scenario || !canModify) return false;
    try {
      await deleteScenario(scenario.id);
      return true;
    } catch {
      setMessage("Could not delete the scenario. Try again.");
      return false;
    }
  }

  return { scenario, phrases, canModify, message, loading, remove };
}

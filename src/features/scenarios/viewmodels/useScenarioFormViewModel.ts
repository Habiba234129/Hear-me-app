import { useEffect, useState } from "react";

import { DEFAULT_SCENARIO_ICON } from "../data";
import {
    SCENARIO_NAME_MAX,
    validateScenarioName,
} from "../logic/validateScenario";
import {
    addScenario,
    getAllScenarios,
    getScenarioById,
    updateScenario,
} from "../repositories/scenarioRepository";

// Pass a scenarioId to edit an existing scenario, or nothing to create a new one.
export function useScenarioFormViewModel(scenarioId?: number) {
  const isEditing = scenarioId !== undefined;
  const [name, setName] = useState("");
  const [icon, setIcon] = useState(DEFAULT_SCENARIO_ICON);
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(isEditing);
  const [unavailable, setUnavailable] = useState(false);

  // When editing, load the current values into the form.
  useEffect(() => {
    if (scenarioId === undefined) return;
    let cancelled = false;

    async function loadExisting(id: number) {
      try {
        const found = await getScenarioById(id);
        if (cancelled) return;
        if (!found || found.isDefault) {
          setUnavailable(true);
        } else {
          setName(found.name);
          setIcon(found.icon);
        }
      } catch {
        if (!cancelled)
          setMessage("Could not load this scenario. Go back and try again.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadExisting(scenarioId);
    return () => {
      cancelled = true;
    };
  }, [scenarioId]);

  function changeName(text: string) {
    setName(text);
    setFieldError(null);
  }

  // Returns true when the scenario was saved.
  async function save(): Promise<boolean> {
    try {
      const all = await getAllScenarios();
      const otherNames = all
        .filter((s) => s.id !== scenarioId)
        .map((s) => s.name);
      const error = validateScenarioName(name, otherNames);
      if (error) {
        setFieldError(error);
        return false;
      }
      if (scenarioId === undefined) {
        await addScenario({ name, icon });
      } else {
        await updateScenario(scenarioId, { name, icon });
      }
      return true;
    } catch {
      setMessage("Could not save the scenario. Try again.");
      return false;
    }
  }

  return {
    isEditing,
    name,
    changeName,
    icon,
    setIcon,
    fieldError,
    message,
    loading,
    unavailable,
    save,
    maxLength: SCENARIO_NAME_MAX,
  };
}

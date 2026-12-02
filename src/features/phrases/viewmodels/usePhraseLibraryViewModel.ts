import { useCallback, useEffect, useState } from "react";

import { getAllScenarios } from "@/features/scenarios/repositories/scenarioRepository";
import type { Scenario } from "@/features/scenarios/types";

import { validatePhraseText } from "../logic/validatePhrase";
import {
    addPhrase,
    deletePhrase,
    getAllPhrases,
    getPhrasesByScenario,
    searchPhrases,
    setFavorite,
    updatePhrase,
} from "../repositories/phraseRepository";
import type { Phrase } from "../types";

// The add/edit form. id is null when adding a new phrase.
type Editor = { id: number | null; text: string; scenarioId: number | null };

export function usePhraseLibraryViewModel() {
  const [phrases, setPhrases] = useState<Phrase[]>([]);
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [query, setQuery] = useState("");
  const [filterScenarioId, setFilterScenarioId] = useState<number | null>(null);
  const [editor, setEditor] = useState<Editor | null>(null);
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const [phraseRows, scenarioRows] = await Promise.all([
        query.trim() ? searchPhrases(query) : getAllPhrases(),
        getAllScenarios(),
      ]);
      setPhrases(phraseRows);
      setScenarios(scenarioRows);
      setMessage(null);
    } catch {
      setMessage(
        "Could not load your phrases. Close the app and open it again.",
      );
    } finally {
      setLoading(false);
    }
  }, [query]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const visiblePhrases =
    filterScenarioId === null
      ? phrases
      : phrases.filter((p) => p.scenarioId === filterScenarioId);

  function startAdd() {
    setEditor({
      id: null,
      text: "",
      scenarioId: filterScenarioId ?? scenarios[0]?.id ?? null,
    });
    setFieldError(null);
  }

  function startEdit(phrase: Phrase) {
    setEditor({
      id: phrase.id,
      text: phrase.text,
      scenarioId: phrase.scenarioId,
    });
    setFieldError(null);
  }

  function cancelEdit() {
    setEditor(null);
    setFieldError(null);
  }

  function changeText(text: string) {
    setEditor((current) => (current ? { ...current, text } : current));
    setFieldError(null);
  }

  function changeEditorScenario(scenarioId: number) {
    setEditor((current) => (current ? { ...current, scenarioId } : current));
    setFieldError(null);
  }

  async function save() {
    if (!editor) return;
    if (editor.scenarioId === null) {
      setFieldError("Choose a scenario for this phrase.");
      return;
    }
    try {
      const inSameScenario = await getPhrasesByScenario(editor.scenarioId);
      const otherTexts = inSameScenario
        .filter((p) => p.id !== editor.id)
        .map((p) => p.text);
      const error = validatePhraseText(editor.text, otherTexts);
      if (error) {
        setFieldError(error);
        return;
      }
      const input = { text: editor.text, scenarioId: editor.scenarioId };
      if (editor.id === null) {
        await addPhrase(input);
      } else {
        await updatePhrase(editor.id, input);
      }
      setEditor(null);
      await refresh();
    } catch {
      setMessage("Could not save the phrase. Try again.");
    }
  }

  async function remove(id: number) {
    try {
      await deletePhrase(id);
      await refresh();
    } catch {
      setMessage("Could not delete the phrase. Try again.");
    }
  }

  async function toggleFavorite(phrase: Phrase) {
    try {
      await setFavorite(phrase.id, !phrase.isFavorite);
      await refresh();
    } catch {
      setMessage("Could not update the favorite. Try again.");
    }
  }

  return {
    visiblePhrases,
    scenarios,
    query,
    setQuery,
    filterScenarioId,
    setFilterScenarioId,
    editor,
    fieldError,
    message,
    loading,
    startAdd,
    startEdit,
    cancelEdit,
    changeText,
    changeEditorScenario,
    save,
    remove,
    toggleFavorite,
  };
}

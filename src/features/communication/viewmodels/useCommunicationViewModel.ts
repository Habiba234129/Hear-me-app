import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";

import { getAllPhrases } from "@/features/phrases/repositories/phraseRepository";
import type { Phrase } from "@/features/phrases/types";
import { getAllScenarios } from "@/features/scenarios/repositories/scenarioRepository";
import type { Scenario } from "@/features/scenarios/types";

import { validateMessage } from "../logic/validateMessage";

export function useCommunicationViewModel() {
  const [text, setText] = useState("");
  const [phrases, setPhrases] = useState<Phrase[]>([]);
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [filterScenarioId, setFilterScenarioId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [showing, setShowing] = useState(false);
  const [replying, setReplying] = useState(false);
  const [reply, setReply] = useState("");

  useFocusEffect(
    useCallback(() => {
      let active = true;
      async function load() {
        try {
          const [phraseRows, scenarioRows] = await Promise.all([
            getAllPhrases(),
            getAllScenarios(),
          ]);
          if (!active) return;
          setPhrases(phraseRows);
          setScenarios(scenarioRows);
          setLoadError(null);
        } catch {
          if (active) {
            setLoadError(
              "Could not load your phrases. You can still type a message.",
            );
          }
        }
      }
      load();
      return () => {
        active = false;
      };
    }, []),
  );

  const visiblePhrases =
    filterScenarioId === null
      ? phrases
      : phrases.filter((p) => p.scenarioId === filterScenarioId);

  function changeText(value: string) {
    setText(value);
    setError(null);
  }

  function usePhrase(phrase: Phrase) {
    setText(phrase.text);
    setError(null);
  }

  function clear() {
    setText("");
    setError(null);
  }

  function show() {
    const problem = validateMessage(text);
    if (problem) {
      setError(problem);
      return;
    }
    setShowing(true);
  }

  function startReply() {
    setReplying(true);
  }

  function backToMessage() {
    setReplying(false);
  }

  function closeShow() {
    setShowing(false);
    setReplying(false);
    setReply("");
  }

  return {
    text,
    visiblePhrases,
    scenarios,
    filterScenarioId,
    error,
    loadError,
    showing,
    changeText,
    usePhrase,
    clear,
    show,
    closeShow,
    setFilterScenarioId,
    replying,
    reply,
    setReply,
    startReply,
    backToMessage,
  };
}

import type { Feature } from "./types";

export const FEATURES: Feature[] = [
  {
    id: "communication",
    icon: "💬",
    title: "Communication",
    description: "Type a message and show it in large text",
  },
  {
    id: "phrases",
    icon: "📚",
    title: "Phrase library",
    description: "Use, add and search ready-made phrases",
  },
  {
    id: "scenarios",
    icon: "🍽️",
    title: "Situation scenarios",
    description: "Phrases for the doctor, restaurant, transport…",
  },
  {
    id: "alert-profiles",
    icon: "🔔",
    title: "Sound alerts",
    description: "Flash and vibrate when a loud sound happens",
    route: "/alert-profiles",
  },
  {
    id: "speech",
    icon: "🎤",
    title: "Speech to text",
    description: "See what the other person is saying, live",
  },
  {
    id: "translation",
    icon: "🌐",
    title: "Translation",
    description: "Translate your messages into another language",
  },
  {
    id: "settings",
    icon: "⚙️",
    title: "Settings",
    description: "Text size, language, alerts and account",
    route: "/settings",
  },
  {
    id: "phrases",
    icon: "📚",
    title: "Phrase library",
    description: "Use, add and search ready-made phrases",
    route: "/phrases",
  },
];

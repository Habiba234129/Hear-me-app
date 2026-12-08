import type { Feature } from "./types";

export const FEATURES: Feature[] = [
  {
    id: "communication",
    icon: "💬",
    title: "Communication",
    description: "Type a message and show it in large text",
    route: "/communication",
  },
  {
    id: "phrases",
    icon: "📚",
    title: "Phrase library",
    description: "Use, add and search ready-made phrases",
    route: "/phrases",
  },
  {
    id: "scenarios",
    icon: "🍽️",
    title: "Situation scenarios",
    description: "Phrases for the doctor, restaurant, transport…",
    route: "/scenarios",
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
    route: "/speech-to-text",
  },
  {
    id: "translation",
    icon: "🌐",
    title: "Translation",
    description: "Translate your messages into another language",
    route: "/translation",
  },
  {
    id: "settings",
    icon: "⚙️",
    title: "Settings",
    description: "Text size, language and alerts",
    route: "/settings",
  },
];

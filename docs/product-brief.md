# Hear Me — product brief

**Problem:** Everyday situations (visiting a doctor, public transport, ordering food) assume both people can hear, so deaf users depend on lip-reading, handwritten notes or other people's help.

**Primary user:** Deaf and hard-of-hearing people, in face-to-face conversations and at home.

## Functional requirements

| FR | Feature | Use cases |
|----|---------|-----------|
| FR1 | Communication screen | Type message → display large text |
| FR2 | Phrase library | Use, add, edit, delete, search phrase |
| FR3 | Situation scenarios | Browse situation, view scenario phrases, create / edit / delete custom scenario |
| FR4 | Sound alert mode | Start / stop sound monitoring, manage alert profile, check mic permission, show sound alert |
| FR5 | Speech to text | Start speech to text, check mic permission, view live transcription |
| FR6 | Translation | Translate text, select target language (Google Translate API) |

- **Device feature:** microphone (sound alerts, speech to text)
- **External API:** Google Translate

## Screen map

| Screen | Route | Purpose | Main action |
|--------|-------|---------|-------------|
| Home | `/` | Hub with one card per feature (no tab bar) | Open a feature |
| Alert profiles | `/alert-profiles` | Choose which sounds alert you and how | Start / stop monitoring |
| Settings | `/settings` | Display, language, alerts & mic, account | Change a setting |
| Coming soon | `/coming-soon/[feature]` | Placeholder for teammates' screens | Go back |

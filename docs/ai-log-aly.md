## Entry 14: Questions about my code

### 1. Microphone and loudness

**Prompt**

> My sound alert screen can't hear anything because I don't know how to use the microphone, and we didn't learn that in the labs. Can you tell me what to do, or write the microphone part for me with expo-audio so it can measure how loud the room is?

**Output**

`useAudioRecorder` from `expo-audio` with `RecordingPresets.HIGH_QUALITY` and `isMeteringEnabled: true`. `useAudioRecorderState(recorder, 200)` reads the level every 200 ms, in decibels. `toLoudnessLevel` in `loudness.ts` turns −60…0 dB into 0…100. Before recording, `enableRecordingMode()` calls `setAudioModeAsync({ allowsRecording: true })`, which iPhones need. Permission follows the Lab 07 camera pattern in `useMicrophonePermission.ts`.

**Critical analysis:** The labs never covered the microphone, so I had no starting point. This answer gave me the expo-audio recorder with metering and a way to turn decibels into a 0 to 100 level. I checked it on my iPhone: the sound monitor showed a level of 63 against a threshold of 45 and triggered the alert.

---

### 2. Recording speech

**Prompt**

> My speech to text screen doesn't record anything yet. Can you fix it so it records speech and gives me the file at the end?

**Output**

`recorder.prepareToRecordAsync()` then `recorder.record()` start a recording. `await recorder.stop()` ends it, and `recorder.uri` is the file path.

**Critical analysis:** It showed the order of the recorder calls (prepare, record, stop) and where the finished file is. I checked it on my iPhone: speech to text recorded me and showed "Hello, are you listening?".

---

### 3. Reading and deleting the file

**Prompt**

> I have the recording, but Gemini won't accept it because it needs base64, and the old recordings stay on the phone. How do I read the file as base64 and delete it afterwards?

**Output**

`new File(uri).base64()` from `expo-file-system` reads the file as base64. `new File(uri).delete()` removes it, inside `finally` so it is deleted even if reading fails (`removeFile` in the speech view model).

**Critical analysis:** Gemini only accepts audio as base64, and without deleting the clips they would pile up on the phone. Reading and deleting in one place, with delete inside finally, keeps storage clean even when a request fails. The working transcript on my phone shows the reading part works.

---

### 4. Sending to Gemini

**Prompt**

> My code doesn't send the audio to Gemini, and in the labs we only did GET requests. Can you write the request that sends the audio and gets the text back?

**Output**

Lab 05 does include POST requests (`/api/attendance`), so this follows the same `fetch` pattern. `geminiTranscriber.ts` sends a POST to `generateContent` with the key from `EXPO_PUBLIC_GEMINI_API_KEY` in the `x-goog-api-key` header. The body holds `inlineData` with `mimeType: 'audio/mp4'` and the base64 audio. The text is read from `candidates[0].content.parts[0].text`. Status 429 and 400/403 become clear error messages.

**Critical analysis:** It corrected my assumption: Lab 05 does use POST requests, so I could follow the same fetch pattern. The answer also turned 429, 400 and 403 into clear messages. The key was tested with a real audio clip, which came back as the exact sentence, and the transcript works on my phone.

---

### 5. Text only showing at the end

**Prompt**

> My transcript only appears after I press Stop, which is too slow. How can I make the text show up every few seconds while the person is still talking?

**Output**

A `setInterval` every 5 seconds calls `rotate()`. It stops the current clip, reads it, starts the next clip straight away, and sends the finished one to Gemini. Text appears clip by clip. Quiet clips (loudest level under 25) are not sent.

**Critical analysis:** Sending short clips makes text appear while the person is still talking. The trade off is a delay of about five seconds and no word by word text, because Expo Go cannot run on-device speech recognition. Skipping quiet clips also saves requests.

---

### 6. List not refreshing and mic staying on

**Prompt**

> When I edit a profile and go back, the list still shows the old data. The mic also stays on after I leave the screen. What am I doing wrong and how do I fix it?

**Output**

In Expo Router, a screen stays mounted when you open another screen on top, so `useEffect` with `[]` does not run again when you come back. `useFocusEffect` runs every time the screen comes into focus, which reloads the list. Its cleanup runs when you leave, which stops the microphone. `useCallback` is needed so it doesn't run on every render.

**Critical analysis:** It explained that Expo Router keeps a screen mounted, which is why the list did not reload. useFocusEffect fixed both problems with one hook. I checked it on my phone: after saving the Work profile it appeared in the list straight away.

---

### 7. App hanging

**Prompt**

> When the internet is slow, my speech screen just hangs with no error. How do I stop it from waiting forever?

**Output**

An `AbortController` with `setTimeout(() => controller.abort(), 20000)` cancels the request after 20 seconds. The `AbortError` becomes "The speech service took too long. Check your connection."

**Critical analysis:** Without a time limit the screen could wait forever with no message. The 20 second timeout gives the user a clear error. I have not tested it on a slow network yet.

---

### 8. Wrong error on Stop

**Prompt**

> If I press Stop in the middle of a recording I sometimes get an error even though nothing broke. Why does this happen and how do I fix it?

**Output**

If Stop is pressed while `rotate()` is between clips, the recorder can be stopped twice, and the second stop throws. `stop()` waits until `rotatingRef` is false, then only stops if `recorder.isRecording` is true.

**Critical analysis:** The error came from Stop being pressed while the app was switching clips, so the recorder was stopped twice. Waiting for the switch to finish fixes it. I could not reproduce it on purpose, so this fix is based on reading the code.

---

### 9. Vibration

**Prompt**

> My alerts only give a short tap, but each profile is supposed to have its own vibration pattern. How do I make the phone vibrate in the profile's pattern and stop when the alert closes?

**Output**

`Vibration.vibrate(profile.vibrationPattern, true)` repeats the profile's pattern, for example `[0, 200, 100, 200]`. `Vibration.cancel()` in `dismissAlert` stops it. On iPhone, vibration is blocked while the microphone records, so `showAlert` calls `pauseMicrophone()` first, and "Keep listening" turns it back on.

**Critical analysis:** Vibration did nothing on my iPhone while the flash worked. The answer explained that iPhones block vibration while the microphone records, the same limit Lab 07 mentions for the camera. After pausing the microphone during the alert, my phone vibrated in the profile's pattern.

---

### 10. Back button on the alert

**Prompt**

> On Android the back button doesn't close my sound alert. How do I fix that?

**Output**

The alert is a `Modal`. Its `onRequestClose={onDismiss}` runs when the Android back button is pressed.

**Critical analysis:** A Modal already has onRequestClose for the Android back button, so it was a one line fix. I only have an iPhone, so I have not tested it on Android.

---

### 11. Keyboard covering Save

**Prompt**

> On iPhone the keyboard covers the Save button on my profile form and I can't get rid of it. What should I change?

**Output**

`keyboardDismissMode="on-drag"` on the form's `ScrollView` closes the keyboard when you drag the screen. `returnKeyType="done"` shows a Done key on the label keyboard.

**Critical analysis:** I found this bug on my iPhone, where the number keyboard has no Done key. Dragging the screen now closes the keyboard, and the label keyboard shows Done. Both are standard React Native props.

---

### 12. Screen reader

**Prompt**

> A screen reader just says "button" on some of my buttons. How do I make it say what each one does?

**Output**

`accessibilityLabel` gives a button a spoken name, for example "Lower threshold" on the − button. `accessibilityRole="button"` says it is a button.

**Critical analysis:** accessibilityLabel gives each button a spoken name for users who rely on a screen reader. I have not tested it with VoiceOver yet.

---

### 13. Back going to the monitor

**Prompt**

> When I go home from the sound monitor and press back on Android, it opens the monitor again. How do I stop that?

**Output**

`router.replace('/')` replaces the sound monitor with Home in the history, so back can't return to it. `router.push('/')` would keep the monitor underneath.

**Critical analysis:** replace removes the sound monitor from the history, so going back cannot reopen it. This is not from the labs, which only use push and back, so I kept it on purpose. I have not tested it on Android.

---

### 14. Scrolling

**Prompt**

> New text in my speech screen ends up below the screen and I have to scroll down every time. Can you make it scroll down by itself?

**Output**

The `ScrollView` has a ref, and `onContentSizeChange` calls `scrollRef.current?.scrollToEnd({ animated: true })` whenever new text makes the content taller.

**Critical analysis:** Auto scroll keeps the newest text on screen during a long conversation, so the user does not have to scroll while reading.

---

### 15. Time on the alert

**Prompt**

> My alert doesn't show when the sound happened. How can I add the time?

**Output**

`setAlertAt(Date.now())` saves the moment the sound is detected. The overlay shows `new Date(detectedAt).toLocaleTimeString()`.

**Critical analysis:** The alert now shows the exact time of the sound, which helps if the user missed it. The time is visible on my iPhone (7:35:32 PM in my screenshot).

---

### 16. Flash

**Prompt**

> My alert flash fades slowly and it's easy to miss. How do I make it blink instead?

**Output**

`Animated.loop(Animated.sequence([...]))` with two short `Animated.timing` steps (150 ms each, 250 ms `delay`) switches the colour layer's opacity between 0 and 1. The short duration makes it blink instead of fade. `useNativeDriver: true` keeps it smooth.

**Critical analysis:** It used Animated.loop from Lab 07, so the flash stays within lab code. Short steps make the screen blink instead of fade, which is easier to notice. I saw the flash on my phone during the loud sound test.

---

### 17. Language in settings

**Prompt**

> The screen reader doesn't say which language is selected in my settings. How do I fix that?

**Output**

`accessibilityState={{ selected }}` on each language button tells the screen reader which one is selected.

**Critical analysis:** accessibilityState tells a screen reader which language is selected, so the setting is usable without seeing the screen. I have not tested it with VoiceOver yet.

---

### 18. Numbers

**Prompt**

> My loudness value sometimes goes below 0 or above 100, and my saved data sometimes isn't valid. How do I keep the number in range and check the data before I use it?

**Output**

`toLoudnessLevel` limits the value with `Math.min(100, Math.max(0, level))` and returns 0 when `Number.isFinite` is false. Saved data is checked before use:

- `parsePattern` checks `Array.isArray` and that every item is a number, and otherwise uses `[]`.
- `readValue` in the settings repository checks that the saved type matches the default, and otherwise uses the default.
- Both are inside `try/catch` around `JSON.parse`.

**Critical analysis:** Limiting the level to 0 to 100 keeps the meter and the threshold check correct, and checking saved data stops a broken value from crashing the app. The level limits are covered by my unit tests in loudness.test.ts, which pass.

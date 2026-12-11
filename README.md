# Deaf Connect AI — Sign Language Communication Platform

Web showcase and interactive browser studio for **Deaf Connect AI**, a real-time bidirectional assistive communication system built on **MediaPipe Hands** (2-hand **126-D** 3D landmarks) and a **5-layer Dense Neural Network**.

Live Website: [https://deaf-connect-ai-website.vercel.app/](https://deaf-connect-ai-website.vercel.app/)

---

## Related Repositories

- **Core ML & Streamlit App:** [AhmedAI-Engineer/Deaf-Connect](https://github.com/AhmedAI-Engineer/Deaf-Connect) (`app_final.py`, `train_model.py`, `labels.py`)
- **Inference & Audio API:** [AhmedAI-Engineer/Deaf-Connect-AI-FastAPI](https://github.com/AhmedAI-Engineer/Deaf-Connect-AI-FastAPI) (`main.py`)

---

## System Architecture (Verified Against Source)

- **Hand Landmark Extraction (MediaPipe Hands):** Configured with `max_num_hands=2`, `min_detection_confidence=0.70`, and `min_tracking_confidence=0.60`. Extracts **126 features** per frame (`2 hands × 21 keypoints × 3 (x, y, z)`: 63 Right-hand coordinates + 63 Left-hand coordinates, zero-padded when one hand is present).
- **5-Layer Dense Neural Network (`train_model.py`):**
  - Architecture: `126 -> 512 -> 256 -> 128 -> 64 -> 16 (Softmax)`
  - Regularization: `BatchNormalization` after the first three dense layers and `Dropout(0.4 / 0.35 / 0.3 / 0.2)`
  - Training: Leakage-free `85% / 15%` stratified split before `6×` Gaussian noise augmentation (`σ = 0.005`) and minority upsampling, `Adam(lr=0.001)`, `categorical_crossentropy`, `EarlyStopping(patience=20)`, `ReduceLROnPlateau(factor=0.5, patience=8)`.
- **Temporal Stabilization (`app_final.py`):**
  - `WARMUP_F = 20` frames skipped on camera startup
  - `STABILITY = 6` consecutive frames required to lock a sign
  - `CONF >= 0.72` minimum confidence threshold
  - `COOLDOWN = 1.5s` between accepted words
  - `MAX_W = 3` word buffer before sentence synthesis
- **16 Supported Signs (`labels.py`):**
  `accident`, `breathe`, `can`, `drink`, `family`, `go`, `help`, `lonely`, `mother`, `now`, `store`, `support`, `we`, `what`, `who`, `wrong`
- **Sentence Synthesis (`_SENT_MAP` & `build_sentence()`):**
  Matches all 10 curated 3-sign templates (plus 3- and 2-word slice matching), falling back to capitalized concatenation ending with `?` if the first word is `who`, `what`, or `can` (otherwise `.`).
- **Bidirectional Speech & Audio:**
  - Sign -> Speech via `pyttsx3` (148 WPM) / FastAPI `POST /speak` or browser Web Speech API `speechSynthesis` fallback.
  - Voice -> Text via `16 kHz` `SpeechRecognition` (`POST /transcribe`) or browser Web Speech API `SpeechRecognition`.

---

## Interactive Browser Studio (`#studio`)

- **Backend Connection Bar:** Configurable FastAPI URL (defaults to `https://deaf-connect-api.onrender.com` with a quick toggle for `http://localhost:8000`), live `/health` status check, and automatic browser-native fallback when offline.
- **Tab 1 — Sign -> Sentence -> Speech:** Live webcam tracking via `@mediapipe/hands` + `@mediapipe/drawing_utils` extracting 126-D vectors for `POST /predict`, paired with a 100% offline **16-Sign Pipeline & Sentence Simulator** (3-word buffer, 6-frame stability indicator, all 10 `_SENT_MAP` phrase presets, and TTS playback).
- **Tab 2 — Voice -> Text Captions:** Real-time microphone transcription via Web Speech API with large high-contrast captions for deaf/hard-of-hearing users, plus optional WAV/AIFF/FLAC upload to FastAPI `POST /transcribe`.
- **Tab 3 — 16-Sign Guide (`#signs`):** Searchable cards with exact emojis and step-by-step instructions from `SIGN_GUIDE` in `app_final.py`, each with a **Test & Speak** button.

---

## Repository Structure

```text
Deaf-Connect-AI-Website/
├── index.html                  # Primary dark-mode showcase & interactive #studio
├── vercel.json                 # Vercel static deployment configuration
├── deaf-connect-website/       # React 19 + Vite 8 workspace scaffold
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
└── README.md
```

---

## Local Preview

```bash
git clone https://github.com/AhmedAI-Engineer/Deaf-Connect-AI-Website.git
cd Deaf-Connect-AI-Website
python -m http.server 8080
```

Open `http://localhost:8080` in your browser or visit [deaf-connect-ai-website.vercel.app](https://deaf-connect-ai-website.vercel.app/).

---

## Author

**Ahmed Awan** — AI/ML & Full-Stack Engineer (BBIT (AI), UET Lahore · FYP Grade A)
- GitHub: [AhmedAI-Engineer](https://github.com/AhmedAI-Engineer)
- LinkedIn: [ahmedawan08](https://www.linkedin.com/in/ahmedawan08)

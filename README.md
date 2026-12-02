# Deaf Connect AI — Sign Language Communication Platform

Web showcase and frontend portal for **Deaf Connect AI**, an assistive communication system designed to bridge communication between deaf/hard-of-hearing individuals and hearing users using real-time **MediaPipe** hand-landmark extraction and **LSTM** temporal sequence modeling.

🌐 **Live Website:** [deaf-connect-ai-website.vercel.app](https://deaf-connect-ai-website.vercel.app/)

---

## System Overview & Architecture

Deaf Connect AI models sign language gestures as temporal sequences rather than isolated static frames:

- **Hand Landmark Tracking (MediaPipe):** Extracts 21 3D hand keypoints (`x`, `y`, `z` coordinates) from camera frames with low computational overhead.
- **Temporal Sequence Modeling (LSTM):** Captures frame-to-frame motion dynamics across gesture sequences to classify signs trained on a custom real-world vocabulary dataset.
- **Responsive Web Showcase (`index.html`):** Presents the end-to-end communication workflow, technical rationale (LSTM vs. CNN-only, MediaPipe landmarks, custom dataset design), and deployment footprint on Vercel.

---

## Tech Stack

- **Web Showcase:** HTML5, CSS3 (Responsive Grid, Syne & DM Sans typography), Vercel
- **Frontend Scaffold:** React 19, Vite 8 (`deaf-connect-website/`)
- **AI / Vision Architecture:** MediaPipe Hand Landmarker, TensorFlow / LSTM Sequence Classifier

---

## Repository Structure

```text
Deaf-Connect-AI-Website/
├── index.html                  # Primary deployed showcase website
├── versel.json                 # Vercel deployment configuration
├── deaf-connect-website/       # React 19 + Vite 8 workspace scaffold
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
└── README.md
```

---

## Local Preview

To preview the primary showcase site locally:

```bash
git clone https://github.com/AhmedAI-Engineer/Deaf-Connect-AI-Website.git
cd Deaf-Connect-AI-Website
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser, or visit the live deployment at [deaf-connect-ai-website.vercel.app](https://deaf-connect-ai-website.vercel.app/).

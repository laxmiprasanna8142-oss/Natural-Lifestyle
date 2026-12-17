# Natural Lifestyle — AI-Powered Health Awareness Platform

Natural Lifestyle is a healthcare digital signage and public education platform designed for 16:9 television screens in hospitals, clinics, waiting rooms, corporate offices, and wellness centers.

## Features

- **Public 16:9 TV Display Mode (`/display` & `/display/:topicId`)**: Full-screen presentation engine with animated medical illustrations, live sentence highlighting, audio waveform, smooth transitions, remote-friendly keyboard shortcuts, and continuous multi-topic looping.
- **ElevenLabs AI Voice Narration (Backend Proxy)**: Cloud Function `/api/tts` calls ElevenLabs `/with-timestamps`, caches MP3s + timing alignments in Firebase Storage, and detects actual audio `ended` events before advancing slides. Gracefully falls back when offline or unconfigured.
- **Admin Dashboard (`/admin`)**: Protected CMS for managing health topics, 10+ health categories, slide sequence, narration speed, durations, document/image uploads, live slide preview, and optional Gemini AI content structuring.
- **Medical Safety Guardrails**: No fabricated statistics, explicit educational disclaimers, credible WHO/CDC/NHS/AHA/NIH references, and pre-publish preview workflow.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

- **Local ElevenLabs & Higgsfield AI Testing**: Create a `.env.local` file in the project root with `ELEVENLABS_API_KEY=your_key_here` and/or `HF_CREDENTIALS=KEY_ID:KEY_SECRET` (never prefix with `VITE_`). Vite's built-in server middleware serves `/api/tts` and `/api/animation/higgsfield/*` securely from Node.js.
- **Local Preview Admin Login**: When Firebase environment variables in `.env` are not set, click **Use Demo Login** on `/admin/login` (default `admin@naturallifestyle.health` / `NaturalCare2026!`) to test full local persistence.

## Firebase + ElevenLabs + Gemini Setup

1. Copy `.env.example` to `.env` and populate your Firebase Web App credentials.
2. Install Cloud Functions dependencies:
   ```bash
   cd functions && npm install && npm run build
   ```
3. Set server-side secrets (never exposed to the frontend):
   ```bash
   firebase functions:secrets:set ELEVENLABS_API_KEY
   firebase functions:secrets:set GEMINI_API_KEY
   ```
4. Deploy Firestore rules, Storage rules, Functions, and Hosting:
   ```bash
   firebase deploy
   ```

## TV Remote Keyboard Shortcuts

- `Space` / `Enter` — Play or Pause
- `ArrowRight` / `ArrowLeft` — Next or Previous Slide
- `M` — Mute / Unmute
- `R` — Replay Slide Narration
- `F` — Toggle Fullscreen
- `T` — Open Topic Playlist Drawer

<div align="center">

<img src="public/logo.svg" alt="WonderLab Logo" width="96" height="96" />

# WonderLab
### **Play. Experiment. Discover. Become a Scientist.**

An interactive, offline-first **3D Science Learning Platform** for children aged **6–12**, combining real-time 3D scientific simulations, safe guided real-world experiments, gamified discovery missions, a personal Science Journal, and a privacy-first Parent Dashboard.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?logo=vercel&logoColor=white)](https://wonderlab-gamma.vercel.app)
[![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-3D_Labs-000000?logo=three.js&logoColor=white)](https://threejs.org/)
[![Languages](https://img.shields.io/badge/Languages-English_%7C_%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE-10b981)](#-international-contributions--translations)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

### 🌐 [Try WonderLab Live → https://wonderlab-gamma.vercel.app](https://wonderlab-gamma.vercel.app)

</div>

---

## 🎯 Core Philosophy

> **"Don't tell children how science works. Let them discover it through experimentation."**

WonderLab bridges **three connected learning environments**:
1. **🌌 Virtual Lab (3D Simulations):** Manipulate real scientific variables in interactive 3D worlds with live telemetry and Day & Night mode lighting.
2. **🧤 Real Lab (Safe Household Experiments):** Hands-on physical experiments using everyday items with Green/Amber safety classifications and Parent PIN approval.
3. **🏆 Game World & Science Journal:** Curiosity-driven XP, badges, scientist ranks, zero-punishment hypothesis testing, and an interactive drawing Sketch Pad.

---

## ✨ Key Features (MVP v1.0)

| Feature | Description |
| :--- | :--- |
| **🌌 3D Science Universe Hub** | Interactive floating 3D Lab Islands with orbit/zoom controls and dynamic **Day & Night Mode** (both UI and 3D sky/sun/stars). |
| **💧 Water Cycle 3D Lab** | Control water availability, heating, cooling, and ambient temperature to observe evaporation, cloud condensation, droplet accumulation, and rain collection. |
| **🌋 Volcano 3D Lab** | Adjust baking soda, vinegar, vent opening width, and cone slope to explore CO₂ gas generation, foam expansion, and flow (explicitly distinguished from real geological magma). |
| **🌱 Plant Growth 3D Lab** | Transparent 3D planter showing underground roots, germination without requiring sunlight, and post-emergence photosynthesis & leaf health. |
| **🧭 7-Stage Discovery Loop** | `Discover → Predict → Experiment → Observe → Explain → Quiz → Reward` — wrong predictions never punish; they encourage testing again! |
| **👧 Age-Adaptive Modes** | **Explorers (6–8 yrs)** with voice narration & simplified controls; **Junior Scientists (9–12 yrs)** with full parameters & live telemetry graphs. |
| **🌐 Bilingual (English + বাংলা)** | One-click language switching across UI, stories, explanations, quizzes, real-world guides, and Web Speech API voice narration. |
| **📓 My Science Journal** | Record hypotheses, observations, conclusions, quick-pick chips, and draw discoveries on an interactive touch/mouse **Sketch Pad**. |
| **🛡️ Parent Hub (PIN: `1234`)** | Create child profiles, switch age modes, approve Real-World experiments, view learning progress, and manage offline/cloud sync. |
| **☁️ Offline-First PWA + Supabase** | Works 100% offline locally (`localStorage` + Service Worker + idempotent sync queue), with full PostgreSQL schema & Row-Level Security ready for Supabase. |

---

## 🏗️ Architecture

```text
WonderLab/
├── public/
│   ├── manifest.json             # PWA manifest (installable on Android/Desktop)
│   ├── sw.js                     # Offline-first Service Worker cache
│   └── icon.svg                  # App icon
├── src/
│   ├── simulations/              # Pure scientific models (decoupled from 3D visuals)
│   │   ├── waterCycleModel.ts
│   │   ├── volcanoModel.ts
│   │   ├── plantGrowthModel.ts
│   │   └── simulations.test.ts   # Vitest scientific invariant & boundary tests
│   ├── components/
│   │   ├── three/                # Three.js / React Three Fiber 3D scenes + WebGL fallback
│   │   ├── Navbar.tsx            # Day/Night toggle, EN/বাংলা toggle, Profile switcher
│   │   ├── ScienceUniverseView.tsx
│   │   ├── VirtualLabView.tsx    # 7-stage guided experiment workspace
│   │   ├── RealLabView.tsx       # Safe physical guides + Parent PIN gate
│   │   ├── MissionsView.tsx      # Ranks, XP, Badges, Mission Board
│   │   ├── ScienceJournalView.tsx# Observation log + HTML5 Sketch Pad
│   │   └── ParentDashboardView.tsx
│   ├── data/labsData.ts          # Content-driven bilingual labs, quizzes & real activities
│   ├── i18n/translations.ts      # English + Bengali dictionary
│   ├── store/useWonderLabStore.ts# Offline-first Zustand store + idempotent sync queue
│   └── services/speechService.ts # Web Speech API voice narration (en-US / bn-BD)
├── supabase/migrations/
│   └── 001_initial_schema.sql    # PostgreSQL schema + COPPA/GDPR-K RLS policies
├── CONTRIBUTING.md               # International open-source contribution guide
├── CODE_OF_CONDUCT.md            # Community guidelines
└── LICENSE                       # Apache License 2.0
```

---

## 🚀 Getting Started (Run Locally)

### Prerequisites
- **Node.js** v18+ and **npm** v9+

### 1. Clone & Install
```bash
git clone https://github.com/rayhanul-islam-git/WonderLab.git
cd WonderLab
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open **http://localhost:5173** in your browser.

> **Demo Accounts Included:** Two child profiles (`Ayaan` age 6–8, `Maya` age 9–12) are pre-loaded so you can test immediately. Default Parent Hub / Real-Lab Approval PIN: **`1234`**.

### 3. Run Scientific Unit Tests & Production Build
```bash
# Run scientific simulation invariant tests (Vitest)
npm test

# Type-check and build production bundle
npm run build
```

---

## ☁️ Connecting Supabase Cloud Sync (Optional)

WonderLab works **100% offline-first out of the box** without any API keys. To enable cloud accounts and cross-device sync:

1. Create a free project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** in Supabase and run [`supabase/migrations/001_initial_schema.sql`](supabase/migrations/001_initial_schema.sql). This sets up all tables (`parents`, `child_profiles`, `labs`, `experiment_attempts`, `missions`, `achievements`, `journal_entries`, `real_world_approvals`) with strict **Row-Level Security (RLS)** policies.
3. Copy `.env.example` to `.env` and add your credentials:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```
4. Restart the dev server (`npm run dev`) or add these variables in your Vercel Project Settings.

---

## 📱 Packaging for Android (APK via Capacitor)

WonderLab is a mobile-responsive PWA and can be packaged into a native Android app:

```bash
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap init WonderLab com.wonderlab.app --web-dir dist
npm run build
npx cap add android
npx cap open android
```

---

## 🌍 International Contributions & Translations

We warmly welcome **developers, science educators, translators, and 3D artists from every country** to help expand WonderLab!

- **Add Your Language (i18n):** Help children in your country learn science in their native tongue (Spanish, French, Arabic, Hindi, Japanese, Swahili, etc.) — open a [New Language Translation issue](.github/ISSUE_TEMPLATE/new_language.md).
- **Build Phase 2–3 Labs:** Help build **Solar System**, **Magnetism**, **Gravity**, **Light & Sound**, or **AR Mode** — open a [New Science Lab Proposal](.github/ISSUE_TEMPLATE/new_science_lab.md).
- **Educator Safety Audits:** Review real-world experiment guides for age appropriateness and safety.

Please read [`CONTRIBUTING.md`](CONTRIBUTING.md) and [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md) before submitting a Pull Request.

---

## 🔒 Child Privacy & Safety Commitment

- **COPPA / GDPR-K Privacy-First:** No targeted ads, no public chat, no precise geolocation, minimal personal data, parent-managed profiles.
- **Physical Safety Guarantee:** Every Real-World Lab activity excludes open flames, toxic chemicals, pressurized containers, mains electricity, and unsupervised sharp tools.

---

## 📄 License

Distributed under the **Apache License 2.0**. See [`LICENSE`](LICENSE) for more information.

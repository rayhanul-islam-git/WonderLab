# Contributing to WonderLab 🌍🔬

Thank you for your interest in contributing to **WonderLab**!
WonderLab is built as an **open, international EdTech platform** so developers, educators, translators, 3D artists, and parents from **every country** can help children aged 6–12 discover science through hands-on experimentation.

---

## 🌟 Ways You Can Contribute Globally

### 1. Translate WonderLab into Your Country's Language (i18n)
WonderLab currently supports **English (`en`)** and **Bengali (`bn`)**, and is architected to scale to any language (Spanish, French, Arabic, Hindi, Japanese, Swahili, etc.):
1. Open `src/types/wonderlab.ts` and add your ISO language code to `Language` and `LocalizedText`.
2. Add translated strings in `src/i18n/translations.ts` and `src/data/labsData.ts`.
3. Update `src/services/speechService.ts` with the BCP-47 voice locale (e.g., `es-ES`, `fr-FR`, `hi-IN`, `ar-SA`).
4. Open a PR using the **New Language Translation** issue template!

### 2. Build a New 3D Science Laboratory
We welcome new Phase 2 & 3 laboratories (e.g., **Solar System**, **Magnetism**, **Gravity**, **Light & Sound**, **Electricity**):
- **Pure Simulation Model First:** Create a pure, deterministic simulation file in `src/simulations/` completely decoupled from 3D visuals.
- **Scientific Unit Tests Required:** Add Vitest assertions in `src/simulations/simulations.test.ts` validating physical invariants and boundary conditions.
- **3D Scene Component:** Add the interactive React Three Fiber scene in `src/components/three/` wrapped in `Canvas3DErrorBoundary` with Day & Night mode support via `SceneEnvironment`.
- **Real-World Experiment Companion:** Every virtual lab must include a safe household experiment card with a **Green** or **Amber** safety rating.

### 3. Science Educator & Child Safety Reviews
Educators and child-safety reviewers can open an issue or PR to:
- Refine age-appropriate explanations (Explorers 6–8 vs. Junior Scientists 9–12).
- Audit physical experiment cards against prohibited hazards (no open flames, toxic chemicals, pressurized containers, mains electricity, or unsupervised sharp tools).

---

## 🛠️ Local Development Workflow

```bash
# 1. Fork the repository on GitHub and clone your fork
git clone https://github.com/<your-username>/WonderLab.git
cd WonderLab

# 2. Install dependencies
npm install

# 3. Run the local development server
npm run dev

# 4. Run scientific simulation unit tests
npm test

# 5. Verify TypeScript & production bundle before opening a PR
npm run build
```

---

## ✅ Pull Request Checklist
- [ ] All scientific unit tests pass (`npm test`)
- [ ] TypeScript and production build succeed (`npm run build`)
- [ ] UI works cleanly in both **Day Mode** and **Night Mode**
- [ ] New text is localized (at least English + your target language)
- [ ] Child safety & privacy standards are strictly upheld (no tracking, no ads, no unsafe real-world steps)
- [ ] Licensed under **Apache 2.0**

We are thrilled to build global science education together with you! 🚀

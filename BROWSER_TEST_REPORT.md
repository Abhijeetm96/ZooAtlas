# ZooAtlas — Browser & Route Verification Report

## Current Interactive-Model Follow-up

- **Playwright Chromium:** `npm.cmd run test:e2e` passed all 8 checks across desktop Chromium and a Pixel 7 mobile viewport. The checks cover direct model URLs, selecting a model from the library, returning to the library, browser back/forward navigation, cross-section available/pending states, and a pathway step change.
- **Unit tests:** `npm.cmd test` passed 7 / 7 tests, including catalogue metadata, source references, normalized Amphioxus callout records, and explicit pending cross-section figures.
- **Production build:** `npm.cmd run build` succeeded (2,274 modules transformed). Vite continues to report the existing large JavaScript chunk warning.
- **Not covered:** The browser tests do not validate the anatomical correctness of hotspot positions or test every model's simulation controls. A Browser-owned visual inspection could not be completed because access to the local origin was denied. Model visual-interaction verification and scientific review therefore remain pending; no model is marked production-tested.
- **Lint:** `npm.cmd run lint` could not start because Windows Application Control blocked Oxlint's native binding. This is an environment execution restriction, not a reported lint result.

The V14 checks below are historical and are preserved as originally recorded.

## Historical V14: Live Browser QA Attempt
- **Target:** `http://localhost:4173/ZooAtlas/` (`vite preview --port 4173` serving the built `dist/` bundle)
- **Status:** **Blocked (Chrome DevTools connection unavailable)**
- **Observed Error:** `Could not connect to Chrome. Check if Chrome is running and remote debugging is enabled by going to chrome://inspect/#remote-debugging. Cause: Could not find DevToolsActivePort for chrome at C:\Users\abhij\AppData\Local\Google\Chrome\User Data\DevToolsActivePort`
- **Action Required for Live DOM Verification:** Launch Chrome with remote debugging enabled (`chrome://inspect/#remote-debugging`) and re-run live UI checks on desktop and mobile (`390×844`) viewports.

## Historical V14: Automated Bundle, Route & Asset Verification (Executed)
- **`node scripts/validateData.mjs`:** Executed after final edits — **0 initial schema errors**, **0 final validation errors**.
  - Verified **94 / 94** normalized concepts resolve cleanly via `resolveConceptResources()` across all 8 units.
  - Verified **94 / 94** concepts carry standalone `detailedContentBlocks` (`0` concepts depending solely on legacy sections).
  - Verified **38 / 38** curated illustration files in `public/illustrations/` match `src/data/scientificIllustrations.json` 1:1.
  - Verified **103** independent anatomical visual subjects in `CONCEPT_IMAGE_REQUIREMENTS.json` (`59` curated, `22` legacy-only, `22` honestly flagged `pending-open-source`).
- **`npm.cmd run build` (`vite build`):** Executed after final edits — **2270 modules transformed**, built cleanly in `875ms` (`dist/index.html`, `dist/assets/index-CE8QBfSu.css`, `dist/assets/index-CLEdY5s6.js`).

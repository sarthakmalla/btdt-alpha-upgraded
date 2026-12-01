# BTDT iOS → Web Parity Progress

## Done
- **Phase 1 (Audit):** Read all 10 Swift files, `Assets.xcassets` (33 imagesets), and `ios-phone.html` wiring. Created `PARITY.md`.
- **Phase 2 (Build):**
  - Copied 34 PNG assets from `Assets.xcassets` into `app-demo/assets/`.
  - Created `app-demo/app.css` (scoped under `.btdt-app`, `AltiqBackground`, floating glass capsule dock, sheets, alerts, status bar, home indicator).
  - Created `app-demo/mock-backend.js` (`BTDTStore` with `localStorage` persistence, `UniversityCatalog`, `KitPhase`, seeded peers/threads/kitTasks/sessions/mentorRequests).
  - Created `app-demo/screens.js` (all 16 screens, sheets, alerts, inline SVG SF Symbols, language switcher listener).
  - Wired `ios-phone.html` to mount `BTDTAppUI` inside `#activeAppShell`.
- **Phase 3 (Verify - Started):**
  - Created `compare_screens.py` (Pillow `390x844` diff with status bar & home indicator masked).
  - Captured `ref/auth.png` from iPhone 17 Pro simulator (`3961C41B-E794-4686-9B90-961747E85D89`).

## Next
- Capture web screenshots at `390x844` for each screen in `PARITY.md` and run `compare_screens.py` against `ref/<screen>.png`, fixing any mismatch > 5%.
- Test all interactive flows end-to-end in at least two languages.

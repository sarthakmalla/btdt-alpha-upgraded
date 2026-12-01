# BTDT iOS → Web Parity Specification

## 1. Screens & Source Files

| # | Screen | Swift Source | Navigation / Presentation | Status | Mismatch % | Notes |
|---|---|---|---|---|---|---|
| 1 | SplashView | `BTDTApp.swift` | Initial overlay (2.5s auto-dismiss or tap) | Pending | - | Shown when `!isSignedIn` |
| 2 | AuthView (Log in & Sign up + OAuth Sheet) | `AuthView.swift` | Root when `!isSignedIn` | Pending | - | Includes Google/Apple OAuth sheet |
| 3 | RoleGateView | `AuthView.swift` | Root when `isSignedIn && userRole.isEmpty` | Pending | - | Student vs Mentor cards |
| 4 | MentorVerifyView | `AuthView.swift` | Root when `userRole == "mentor" && !mentorVerified` | Pending | - | Academic email, ID scan, policy toggle |
| 5 | StudentOnboardingView | `AuthView.swift` | Root when `userRole == "student" && !studentOnboarded` OR sheet from HomeView | Pending | - | Profile photo, bio, route, stage |
| 6 | HomeView | `HomeView.swift` | Student Tab 0 | Pending | - | Top bar, route hero card, milestone, recent activity, quick facts, safe-chat banner |
| 7 | PeersView (Mentors) | `PeersView.swift` | Student Tab 1 | Pending | - | Segmented filter, route mentors, MentorDetailSheet, BookSessionSheet |
| 8 | ChatView (Messages) | `ChatView.swift` | Student Tab 2 | Pending | - | Thread list → push `ChatThreadView` |
| 9 | ChatThreadView | `ChatView.swift` | Push from `ChatView` or `MentorMenteesTab` | Pending | - | Hides tab bar, Safe Student Protocol alert, contact-info blocker, photo/PDF attach, image preview |
| 10 | KitView (Relocation Kit) | `KitView.swift` | Student Tab 3 | Pending | - | 4 phases → push `KitZoneDetailView` |
| 11 | KitZoneDetailView | `KitView.swift` | Push from `KitView` | Pending | - | Toggle tasks, add custom task |
| 12 | SessionsView | `SessionsView.swift` | Student Tab 4 | Pending | - | Upcoming & Active sessions list |
| 13 | MentorMenteesTab (Chat) | `MentorView.swift` | Mentor Tab 0 | Pending | - | Add Custom Checklist Item sheet + active mentee threads |
| 14 | MentorRequestsTab | `MentorView.swift` | Mentor Tab 1 | Pending | - | Filter (All/Pending/Accepted), boarding-pass cards, Accept/Decline |
| 15 | MentorEarningsTab | `MentorView.swift` | Mentor Tab 2 | Pending | - | Payout hero card → Verified Sessions sheet, 3 service toggle cards |
| 16 | MentorProfileTab | `MentorView.swift` | Mentor Tab 3 | Pending | - | Photo, ShareLink, Aura Reviews sheet, Origin/Campus inline edit, Languages inline edit, Availability sheet |

## 2. Navigation Graph

- **Root Gate (`BTDTApp.swift`)**:
  - `showSplash` (2.5s or tap) →
  - `!isSignedIn` → `AuthView`
  - `userRole.isEmpty` → `RoleGateView`
  - `userRole == "mentor" && !mentorVerified` → `MentorVerifyView`
  - `userRole == "mentor"` → `MentorView` (4-tab floating capsule dock: Chat, Requests, Earnings, Profile)
  - `!studentOnboarded` → `StudentOnboardingView`
  - Else → `ContentView` (5-tab floating capsule dock: Home, Mentors, Chat, Kit, Sessions)
- **Tab Bar**: Hidden when `isInChatThread == true`.
- **Sheets / Modals**:
  - `AuthView`: OAuth confirmation sheet (`oauthProvider != nil`)
  - `HomeView`: `StudentOnboardingView(isEditingProfile: true)` sheet
  - `PeersView`: `MentorDetailSheet`, `BookSessionSheet`
  - `ChatThreadView`: `Safe Student Protocol` alert, `previewImage` fullscreen cover, Photo/PDF picker
  - `MentorTopBar`: `Notifications` sheet
  - `MentorMenteesTab`: `New Checklist Item` sheet
  - `MentorEarningsTab`: `Verified Sessions` sheet
  - `MentorProfileTab`: `Aura · 99/100` reviews sheet, `Availability` sheet

## 3. Models & Store (`Models.swift`)

- `Peer(id, name, degree, year, languages, replyMinutes, aura, isOnline, bio)`
- `ChatMessage(id, text, isFromMe, timestamp, imageData, pdfName)`
- `ChatThread(id, peer, messages, unread)`
- `KitTask(id, phase, title, subtitle, updatedByMentor, mentorNote, isDone, decision, recipientEmail)`
- `KitPhase`: `"1. Pre-Arrival & Applying"`, `"2. Essentials & Packing"`, `"3. Post-Landing Setup"`, `"4. Post-Arrival Essentials"`
- `UniversityOption(id, name, country)` & `UniversityCatalog` (30 universities across 11 countries, `assetName`, `crestCode`)
- `SessionBooking(id, peerName, type, dateLabel, status)`
- `MentorRequest(id, studentName, route, tier, topic, status)`
- `BTDTStore`: persisted in `localStorage` (replacing `@AppStorage` & `FileManager`).
- Special demo credentials in `AuthView`:
  - `1` / `1` → Admin (`Admin`, `admin@btdt.app`, `isAdmin = true`, `mentorVerified = true`)
  - `2` / `2` → `Priya Deshmukh` (`priya@btdt.app`, student, onboarded)
  - `3` / `3` → `Karthik Nair` (`karthik@btdt.app`, student, onboarded)
  - `4` / `4` → `Riya Verma` (`riya@btdt.app`, student, onboarded)

## 4. Design Tokens

- **Colors (Dark Mode)**:
  - `obsidian`: `#141213`
  - `cardSurface`: `#1c1c1e`
  - `crimzon`: `#ff5a2e`
  - `crimzonDeep`: `#3a1a12`
  - `green`: `#34c759` (iOS system green)
  - `red`: `#ff3b30` (iOS system red)
  - `blue`: `#0a84ff`, `orange`: `#ff9f0a`
- **Background (`AltiqBackground`)**:
  - Base `#141213`, 3 layered mountain PNGs (`mountain-far.png` 0.32, `mountain-mid.png` 0.42, `mountain-fg.png` 0.55), top radial crimzon glow, vertical obsidian gradient overlay.
- **Typography**: SF Pro / `-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", sans-serif`; `.monospaced()` → `ui-monospace, SFMono-Regular, Menlo, monospace`; `.rounded` → `ui-rounded, -apple-system, sans-serif`.
- **Radii**: Capsules (`9999px`), Cards (`20px`, `18px`, `16px`, `14px`, `12px`), Inputs (`10px`–`12px` or Capsule).
- **SF Symbols → Inline SVG**: `house.fill`, `person.2.fill`, `bubble.left.and.bubble.right.fill`, `briefcase.fill`, `calendar`, `checkmark`, `envelope`, `lock`, `eye`, `eye.slash`, `person`, `globe`, `lock.rotation`, `exclamationmark.triangle.fill`, `arrow.right`, `arrow.left`, `chevron.left`, `chevron.right`, `chevron.up.chevron.down`, `airplane`, `airplane.arrival`, `shield.checkered`, `eurosign.circle.fill`, `doc.text.magnifyingglass`, `bag.fill`, `building.columns.fill`, `checkmark.circle.fill`, `circle`, `plus.circle.fill`, `arrow.up.circle.fill`, `doc.fill`, `photo.on.rectangle`, `xmark.circle.fill`, `exclamationmark.shield.fill`, `bell.fill`, `bell.badge.fill`, `tray.full.fill`, `person.crop.circle.fill`, `checklist`, `video.fill`, `bubble.left.and.text.bubble.right.fill`, `sparkles`, `camera.viewfinder`, `checkmark.seal.fill`, `square.and.arrow.up`, `calendar.badge.checkmark`, `clock`, `graduationcap.fill`.

## 5. Assumptions

- Swift app has no `Localizable.strings`; all strings are English in Swift source. We will extend `translations.js` with `app.*` keys for all supported site languages and hook the site's language switcher to re-render the app inside `ios-phone.html`.
- `SignInWithAppleButton`, `PhotosPicker`, `fileImporter` (PDF), `ShareLink`, and `Apple Calendar` sync are simulated with realistic web flows (modal/file input/clipboard toast).
- Web viewport inside `ios-phone.html` is `390x844` scaled to fit the phone frame, with iOS status bar (`9:41`, signal/wifi/battery) and home indicator.

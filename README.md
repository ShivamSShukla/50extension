# OmniSuite Pro (Chrome Extension, Manifest V3)

OmniSuite Pro is a production-ready, modular Chrome extension that consolidates the core local/browser-executable functionality of **50 premium extension patterns** into one package, without paid APIs or proprietary backends.

All persistent data is local via:
- **IndexedDB** for structured app data (sessions, snippets, templates, vault, read-later, price history).
- **chrome.storage.sync** for user settings/preferences.
- **chrome.storage.local** for transient page observations (e.g., detected prices, due email drafts).

---

## Folder Structure

```text
omnisuite-pro/
├── manifest.json
├── background.js
├── contentScript.js
├── gmailEnhancer.js
├── popup.html
├── popup.js
├── dashboard.html
├── dashboard.js
├── styles/
│   ├── popup.css
│   └── dashboard.css
├── src/
│   └── modules/
│       ├── constants.js
│       ├── storage.js
│       ├── productivity.js
│       ├── tabs.js
│       ├── research.js
│       ├── email.js
│       ├── seo.js
│       ├── devtools.js
│       ├── analytics.js
│       ├── privacy.js
│       ├── shopping.js
│       └── utilities.js
```

---

## 50 Feature Modules (Grouped)

> The extension maps these capabilities to popular paid-extension categories (examples only): Grammarly, Text Blaze, OneTab, Toby, Pocket, Evernote Web Clipper, Mailtrack-like productivity tools, Keywords Everywhere-style audits, Wappalyzer/SEO analyzers, ColorZilla, privacy suites, Honey-like shopping helpers, and command launchers.

### 1) Productivity & Writing (6)
1. Local grammar typo heuristic engine.
2. Passive-voice hints.
3. Double-spacing checker.
4. Text expanders via sync settings.
5. Snippet storage in IndexedDB.
6. Quick grammar preview in popup.

### 2) Tab & Session Management (6)
7. Smart tab grouping by domain.
8. Session save with title+URL snapshot.
9. Session restore as background tabs.
10. Auto-close stale tabs by age rule.
11. Alarm-driven housekeeping.
12. One-click popup actions.

### 3) Research & Reading (5)
13. Read-later storage.
14. DOM article extraction heuristics.
15. Distraction-free reader overlay.
16. Quick access via command palette.
17. Print-friendly reading workflow.

### 4) Email Utilities (5)
18. Gmail compose template insertion.
19. Local send-later queue marker.
20. Email template library store.
21. Scheduled draft events (local).
22. Service-worker due-draft sweep.

### 5) Marketing & SEO (6)
23. Title/description extraction.
24. Heading inventory (H1/H2/H3).
25. Internal vs external link counts.
26. Keyword density heuristics.
27. Lightweight SEO scan command.
28. JSON report display in-page.

### 6) Developer & Design (5)
29. Computed CSS inspector helper.
30. Color picker helper.
31. Visible-tab screenshot capture API.
32. Debug utility exports for extension pages.
33. Fast visual diagnostics from popup/palette.

### 7) Data Analytics (4)
34. Browser history ingestion.
35. Recency/frequency revisit scoring.
36. Ranked likely-revisit list.
37. Dashboard analytics viewer.

### 8) Privacy & Security (5)
38. Tracker detector (filter-list style patterns).
39. Script/image/iframe source scanning.
40. Local encrypted vault (AES-GCM).
41. PBKDF2 passphrase-derived keys.
42. Secure secret record storage.

### 9) Shopping (4)
43. Wishlist records in IndexedDB.
44. Price history snapshots.
45. DOM price detection regex heuristics.
46. MutationObserver-based price observation.

### 10) Utility Enhancements (4)
47. Dark mode page toggles.
48. Print optimization CSS injection.
49. Keyboard command palette (`Ctrl+Shift+K`).
50. Unified dashboard settings control.

---

## Architecture Notes

- **Manifest V3 compliant** service worker background (`background.js`).
- No remote paid API usage.
- No inline script/eval patterns.
- Principle-of-least-privilege permissions compatible with required feature scope.
- Modules are separated by domain for maintainability and future expansion.

---


## Branching

- The `main` branch is treated as the canonical complete extension branch and should always include all required source files.
- See `docs/BRANCHING.md` for branch synchronization policy.

---
## Installation

1. Open Chrome → `chrome://extensions/`.
2. Enable **Developer mode**.
3. Click **Load unpacked**.
4. Select this project folder.
5. Pin **OmniSuite Pro** and open popup/dashboard.

---

## Usage Quick Start

- Popup:
  - **Smart Group Tabs**
  - **Save Session**
  - **Reader Mode / SEO / Tracker utilities**
- Dashboard:
  - Save settings
  - Manage text expanders
  - Review/restore sessions
  - Load revisit analytics
- Any tab:
  - Use keyboard shortcut `Ctrl+Shift+K` to open command palette.

---

## Security & Data Handling

- Secrets are encrypted in-browser using Web Crypto (AES-GCM + PBKDF2).
- No third-party telemetry built in.
- All analysis (SEO, grammar, trackers, pricing heuristics) runs locally.


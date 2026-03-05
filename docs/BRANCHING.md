# Branch Synchronization Policy

This repository keeps the full OmniSuite Pro extension source on the `main` branch.

## What this means

- All extension files (manifest, service worker, content scripts, popup, dashboard, modules, styles, and docs) must exist on `main`.
- Feature branches should be merged/cherry-picked back so `main` remains complete and installable.
- `main` should always be loadable via `chrome://extensions` using **Load unpacked**.

## Current sync action

This update ensures the latest OmniSuite Pro implementation on the working branch is ready to be synced to `main`.

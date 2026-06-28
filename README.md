# Meetwoyou — Connect. Chat. Meet.

A complete Firebase + Cloudinary powered social web-app (Pure HTML / CSS / JS) — installable PWA, ready for GitHub Pages hosting.

## What's inside

| File | Purpose |
|---|---|
| `index.html` | Login / Signup / Forgot password (Firebase Auth + Google) |
| `dashboard.html` | Main app — Feed, Stories, Reels, Search, Messenger, Notifications, Profile, Insights |
| `messenger.html` | **Stand-alone Messenger** — installable as its own PWA |
| `reels.html` | Vertical short-video feed |
| `admin.html` | Admin panel — analytics charts, user/post control, reports, broadcast |
| `privacy.html` | Privacy Policy |
| `terms.html` | Terms of Service |
| `sw.js` | Service worker (offline shell + smart caching) |
| `site.webmanifest` / `manifest.json` | Main PWA manifest with shortcuts to Messenger & Reels |
| `messenger-manifest.json` | Manifest for standalone Messenger install |
| Icons / favicons | Logo & PWA icons |

## Deploy to GitHub Pages

1. Create a public repository (e.g. `meetwoyou`).
2. Upload all files from this folder to the repository root.
3. Repo → Settings → Pages → Source: `main` branch, `/ (root)`.
4. Your site is live at `https://<your-username>.github.io/meetwoyou/`.

That's it — Firebase + Cloudinary already configured.

## Admin access

Login with the admin email registered in Firebase (currently `admin@meetwoyou.com`). Auto-redirect routes to `admin.html`.

## Firestore collections used

`users`, `posts`, `stories`, `messages`, `reports`, `logs`, `notifications`,
`postViews` (new — for Post Insights), `videoViews` (new — for video view counts).

## New in this build

- ✨ **Post Insights** — every creator can see who viewed each post + country, city, age-range, gender breakdown.
- 📹 **Video views counter** on every video post + reel.
- 🎬 **Reels** — vertical autoplay short-video feed.
- 🔔 **Notifications** tab inside dashboard.
- 💬 **Standalone Messenger PWA** — installable separately from `messenger.html`.
- 🛡️ **Admin charts** — Chart.js powered analytics, broadcast notifications, demographics summary.
- 📄 **Privacy Policy** and **Terms of Service** pages.
- ⚡ **Smoother loading** — network-first SW for HTML, cache-first for assets, never caches Firebase/Cloudinary API calls.
- 🚀 PWA shortcuts (long-press app icon → Messenger / Reels).

## Founder

**Sabbir Hosen Akash** — Founder & CEO, Meetwoyou.

© 2026 Meetwoyou. All rights reserved.

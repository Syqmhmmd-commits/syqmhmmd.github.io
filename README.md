<div align="center">

# ⚙️ Portfolio

**Personal hobbyist portfolio — Syauqii Dzakiir Muhammad (`youthfx`)**

[![Live](https://img.shields.io/badge/live-syqmhmmd--commits.github.io-ffb000?style=flat-square)](https://syqmhmmd-commits.github.io/syqmhmmd.github.io/)
[![Releases](https://img.shields.io/badge/releases-rosemary--releases--web-262D3A?style=flat-square)](https://rosemary-releases-web.vercel.app/)
[![GitHub Pages](https://img.shields.io/badge/hosted%20on-GitHub%20Pages-blue?style=flat-square)](https://pages.github.com/)

**Live Demo →** [syqmhmmd-commits.github.io/syqmhmmd.github.io](https://syqmhmmd-commits.github.io/syqmhmmd.github.io/)

</div>

---

## 📖 About

Personal page for my hobbyist custom kernel builds, recovery archive notes, and small side projects on **Redmi Note 10S / POCO M5s** (`rosemary` / MT6785). Built purely for tinkering, learning from logs, and sharing experimental builds.

## ✨ Features

- 📟 **Terminal Aesthetic** — Dark background with Amber (`#ffb000`) accents and monospace typography.
- ⌨️ **Typing Prompt** — Simple terminal command animation in the hero section (respects `prefers-reduced-motion`).
- 🔄 **GitHub Repo Sync** — Fetches recent repositories via GitHub API with a 5s timeout and 1-hour `localStorage` cache.
- 🛡️ **Offline Fallback** — Shows a static fallback list of kernel & recovery repos when API limits or network errors occur.
- 🔒 **Basic XSS Escaping** — Escapes strings from external API data via `escapeHTML()` before rendering.
- ♿ **Accessibility & Responsive** — Keyboard focus outlines, skip link, reduced-motion support, and mobile-friendly layout.

## 🛠️ Tech Stack

- **HTML5** — Semantic structure & meta tags.
- **CSS3** — Custom properties, layout styling, and reduced-motion rules.
- **Vanilla JavaScript** — `fetch` with `AbortController`, `localStorage` caching, and DOM rendering.
- **GitHub Pages** — Static hosting with no build step required.
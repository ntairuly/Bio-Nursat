# Interactive RPG-Map Personal Bio Website

**KBTU Software Engineering TSIS #01**

## Overview

This project is a static, client-side MVC personal biography website presented as an interactive RPG-style map. Visitors explore verified academic background, public projects, and hobbies through road forks and themed locations. It uses semantic HTML5, CSS3, Vanilla JavaScript ES6+, external UTF-8 localization dictionaries, and static raster assets. It has no backend, database, authentication, or external runtime dependency.

## Author & Live Demo

- **Author:** Tairuly Nursat
- **GitHub:** <https://github.com/ntairuly>
- **Live InfinityFree HTTPS URL:** `https://<your-subdomain>.freedev.app`

## Key Interactive Features

- Parting-clouds entrance animation revealing the starting crossroad.
- Two-stage road forks with centered contextual wooden pointers.
- Five themed locations: Machine City, Fantasy Tech Tavern, Mage Tower, Pond, and Fantasy Arena.
- A transition with 3 running characters before each target location view.
- Fixed top-right brain icon for Kazakh (`kz`), Russian (`ru`), and English (`en`) switching without resetting route state.
- Persistent Back and Home navigation.
- Privacy Statement confirming zero tracking cookies, telemetry storage, or personal identity harvesting.

## Project Structure

```text
se-tsis01-rpg-portfolio/
├── AGENTS.md                   # Standing instructions and constraints for AI coding agents
├── README.md                   # Project overview, local setup, deployment, and licenses
├── OWNER_BIO.md                # Structured public owner profile used to populate i18n JSONs and README
├── index.html                  # Semantic HTML5 shell
├── css/
│   ├── main.css                # Global layout, responsive styles, and modal cards
│   └── animations.css          # Parting-clouds and 3-running-characters animations
├── js/
│   ├── app.js                  # Application entry point
│   ├── router.js               # Fork navigation, Back/Home stack, and transition state
│   ├── i18n.js                 # Localization engine and DOM text updater
│   └── data/
│       └── locations.js        # Location metadata and image asset paths
├── translations/
│   ├── kz.json                 # Kazakh localization dictionary
│   ├── ru.json                 # Russian localization dictionary
│   └── en.json                 # English localization dictionary
└── assets/
    ├── icons/
    │   ├── brain.png           # Top-right language switcher icon
    │   ├── back.png            # Back navigation icon
    │   ├── home.png            # Home navigation icon
    │   └── contact.png         # Contact control icon
    └── map/
        ├── bg-main-fork.png
        ├── bg-hobby-fork.png
        ├── cloud-left.png
        ├── cloud-right.png
        ├── wooden-pointer.png
        ├── ui-board.png       # Board background; text is rendered in HTML/CSS
        ├── avatar-owner.png   # Owner portrait slot with initial fallback
        ├── loc-machine-city.png
        ├── loc-tavern.png
        ├── loc-mage-tower.png
        ├── loc-pond.png
        ├── loc-arena.png
        └── runners-3.png
```

Location cards and the Contact/Privacy board render crisp HTML/CSS text over `assets/map/ui-board.png`; text is never baked into images. The owner portrait slot renders `assets/map/avatar-owner.png` inside a circular frame with an `onerror` initial-monogram fallback until the owner adds their photo.

## Local Setup

1. Clone or download the repository.
2. Open a terminal at the repository root.
3. Start a lightweight HTTP server:

   ```bash
   python3 -m http.server 8080
   ```

4. Visit <http://localhost:8080>.

The HTTP server is required because the Fetch API loads the external localization JSON files; opening `index.html` directly with `file://` is not supported. An IDE live server is also acceptable.

## InfinityFree Deployment

1. Create or select the InfinityFree site and wait for the free subdomain DNS/SSL provisioning to complete.
2. Upload the contents of this repository into the remote `htdocs` directory.
3. Preserve the relative directory structure and filenames, including `translations/` and `assets/`.
4. Do not upload or require backend code, databases, Node.js, package managers, or runtime services.
5. Open the HTTPS subdomain and verify the cloud entrance, both fork stages, all five locations, transitions, Back/Home controls, and language switching.
6. Confirm the certificate is active and that the browser reports no mixed-content resources.

## Licenses & Attribution

| Component / Asset | Version | Source | License | Purpose |
|---|---:|---|---|---|
| Inter Font Family | 4.0 | Google Fonts | SIL Open Font License 1.1 | Interface and card typographic hierarchy |
| Normalize.css | 8.0.1 | GitHub Upstream | MIT License | Baseline cross-browser stylesheet reset |
| Map, Cloud, Pointer & Sprites | 1.0 | Author | Custom Artwork MIT / Author | Dedicated visual cartography, clouds, and animations |
| Owner Portrait / Photo (`avatar-owner.png`) | 1.0 | Author Photo / Portrait | All Rights Reserved | Personal bio & contact card portrait |
| Biography & Descriptive Text | 1.0 | Created by Author | All Rights Reserved | Educational history, project logs, bio records |

## Privacy Statement

This static website uses no tracking cookies, stores no telemetry, and performs no personal identity harvesting. Restricted personal data—phone numbers, home addresses, national IDs, passport scans, biometric identifiers, GPA/grades, official transcripts, banking records, and third-party images—is excluded.

## Source of Owner Facts

All biography content in this document and future localization dictionaries must be mapped from `OWNER_BIO.md`. Agents must read that file before making such updates and must not invent facts.

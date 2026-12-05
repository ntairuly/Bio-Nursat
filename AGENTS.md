# AGENTS.md

## 1. Project Summary & Stack

- **Project:** Interactive RPG-Map Personal Bio Website — KBTU Software Engineering TSIS #01.
- **Architecture:** Static client-side Model-View-Controller (MVC); no backend server, database, authentication, or external runtime dependencies.
- **Stack:** Semantic HTML5, CSS3, and Vanilla JavaScript ES6+.
- **Model:** `translations/kz.json`, `translations/ru.json`, `translations/en.json`, and `js/data/locations.js`.
- **View:** `index.html`, `css/main.css`, `css/animations.css`, and assets in `assets/icons/` and `assets/map/`.
- **Controller:** `js/app.js`, `js/router.js`, and `js/i18n.js`.
- Do not add Node.js execution dependencies, package-manager dependencies, compiler/bundler requirements, backend frameworks, databases, Three.js, Phaser, Unity WebGL, or other heavy runtime systems.

## 2. Exact Repository Map

```text
se-tsis01-rpg-portfolio/
├── AGENTS.md
├── README.md
├── OWNER_BIO.md
├── index.html
├── css/
│   ├── main.css
│   └── animations.css
├── js/
│   ├── app.js
│   ├── router.js
│   ├── i18n.js
│   └── data/
│       └── locations.js
├── translations/
│   ├── kz.json
│   ├── ru.json
│   └── en.json
└── assets/
    ├── icons/
    │   ├── brain.png
    │   ├── back.png
    │   ├── home.png
    │   └── contact.png
    └── map/
        ├── bg-main-fork.png
        ├── bg-hobby-fork.png
        ├── cloud-left.png
        ├── cloud-right.png
        ├── wooden-pointer.png
        ├── ui-board.png
        ├── avatar-owner.png
        ├── loc-machine-city.png
        ├── loc-tavern.png
        ├── loc-mage-tower.png
        ├── loc-pond.png
        ├── loc-arena.png
        └── runners-3.png
```

The structure above is normative. Preserve every path and architectural concern.

## 3. Local Run & InfinityFree Hosting

- Serve through HTTP so the Fetch API can load JSON; do not open `index.html` with `file://`.
- From the repository root run `python3 -m http.server 8080`, then visit `http://localhost:8080`.
- An IDE/static live server may be used if it serves the repository over HTTP.
- InfinityFree is a static HTTPS host. Upload the website contents into the remote `htdocs` directory.
- Upload only static HTML, CSS, JavaScript, JSON, Markdown, and image assets; do not depend on server-side code, a database, Node.js, or runtime installation.
- Validate the free subdomain certificate and DNS propagation before reporting the HTTPS URL. Do not introduce mixed-content resources.

## 4. Standing Coding, Accessibility & Performance Rules

- Use only HTML5, CSS3, and Vanilla JavaScript ES6+; keep MVC concerns separated.
- Keep all user-facing copy in UTF-8 external dictionaries: `translations/kz.json`, `translations/ru.json`, and `translations/en.json`.
- Preserve route and transition state when the top-right brain switcher changes locale; update visible copy, sign labels, `lang`, and the document title.
- Provide keyboard operation for every interactive signpost, directional trigger, and control using sequential `Tab` navigation and `Enter` activation.
- Every interactive element needs an explicit `aria-label`; every image needs accurate `alt` text; touch targets must be at least 44px.
- Keep cold load and stage-to-stage transitions under 3 seconds; optimize image assets and avoid blocking external scripts.
- Maintain structural integrity from 360px through 1920px, including 360–480px portrait, 768×1024px tablet, and 1440×900px-and-above desktop layouts.
- Keep HTTPS resources free of passive and active mixed content. Never embed credentials, access tokens, or secrets.
- Use an automated fallback for missing translation keys. Declare UTF-8 so Kazakh glyphs render correctly.
- Render crisp HTML/CSS text for location cards and the Contact/Privacy board over `assets/map/ui-board.png`; never bake text into image assets.
- Render `assets/map/avatar-owner.png` inside a circular frame and provide an `onerror` initial-monogram fallback until the owner adds their photo.

## 5. Owner Data & Privacy Guardrails

- **Mandatory:** Every coding agent must read `OWNER_BIO.md` before populating or updating `README.md` or `translations/{kz,ru,en}.json`.
- Map biography text only from verified `OWNER_BIO.md` content. Never invent biographical facts, academic metrics, achievements, projects, reading lists, or other personal details.
- If a field is blank, use an explicit `[TODO: Fill in from OWNER_BIO.md]` placeholder.
- Never include restricted personal data: phone numbers, home/residential addresses, national IDs, passport scans, biometric identifiers, GPA/grades, official transcripts, banking records, or images of third parties.
- Public contact information may include only the verified profile data in `OWNER_BIO.md` and must retain the explicit privacy statement: no tracking cookies, telemetry storage, or personal identity harvesting.

## 6. Definition of Done

- [ ] FR1: Entrance clouds part smoothly and reveal the starting fork.
- [ ] FR2: Both road-fork stages and contextual wooden pointers work.
- [ ] FR3: Every selected path/location/pointer shows the 3-running-character transition.
- [ ] FR4: Machine City renders only verified academic, project, and career data.
- [ ] FR5: Games, Books, Swimming, and Boxing locations render verified hobby data.
- [ ] FR6: Brain control switches kz/ru/en without resetting route/state and updates all required labels.
- [ ] FR7: Public contacts and the explicit privacy statement are present.
- [ ] FR8: Back returns one stage/intersection; Home resets to the root crossroad.
- [ ] NFR1: Cold load and transitions complete within 3 seconds; assets are optimized.
- [ ] NFR2: Layout works from 360px–1920px and controls have 44px minimum targets.
- [ ] NFR3: All controls support Tab/Enter, have `aria-label`, and images have accurate `alt`.
- [ ] NFR4: Owner facts come only from `OWNER_BIO.md`; restricted data and fabrication are absent.
- [ ] NFR5: HTTPS has no mixed content and source contains no secrets.
- [ ] NFR6: UTF-8 and separated JSON localization with missing-key fallback are implemented.
- [ ] Exact paths remain intact; no prohibited runtime or dependency is added.
- [ ] Local HTTP serving and InfinityFree `htdocs` deployment are validated.

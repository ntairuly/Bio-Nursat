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
├── TSIS #01 - Spec for AGENTS.md and README.md (1).pdf
├── index.html
├── css/
│   ├── animations.css
│   └── main.css
├── js/
│   ├── data/
│   │   └── locations.js
│   ├── app.js
│   ├── i18n.js
│   └── router.js
├── translations/
│   ├── en.json
│   ├── kz.json
│   └── ru.json
└── assets/
    ├── board/
    │   ├── binary-tree.webp
    │   ├── boxing-gloves.webp
    │   ├── boxing-ring.webp
    │   ├── chess.webp
    │   ├── coding.webp
    │   ├── data-centre.webp
    │   ├── dice.webp
    │   ├── education-kbtu.webp
    │   ├── front-crawl.webp
    │   ├── keyboard.webp
    │   ├── old-books.webp
    │   ├── open-books.webp
    │   ├── pool-lanes.webp
    │   ├── server-racks.webp
    │   └── single-board-computer.webp
    ├── fonts/
    │   ├── OFL.txt
    │   ├── inter-cyrillic-ext-wght-normal.woff2
    │   ├── inter-cyrillic-wght-normal.woff2
    │   └── inter-latin-wght-normal.woff2
    ├── icons/
    │   ├── back-display.png
    │   ├── back.png
    │   ├── brain-display.png
    │   ├── brain.png
    │   ├── contact-display.png
    │   ├── contact.png
    │   ├── home-display.png
    │   ├── home.png
    │   └── hotspot.png
    ├── ui/
    │   ├── avatar-owner.png
    │   ├── avatar-owner.webp
    │   ├── btn-start-cloud.png
    │   └── btn-start-cloud.webp
    └── map/
        ├── bg-hobby-fork-display.png
        ├── bg-hobby-fork-display.webp
        ├── bg-hobby-fork.png
        ├── bg-loading.png
        ├── bg-loading.webp
        ├── bg-main-fork.png
        ├── bg-programmer-fork.png
        ├── bg-programmer-fork.webp
        ├── cloud-left-display.png
        ├── cloud-left-display.webp
        ├── cloud-left.png
        ├── cloud-right-display.png
        ├── cloud-right-display.webp
        ├── cloud-right.png
        ├── frame-portrait.png
        ├── loc-arena-display.png
        ├── loc-arena.png
        ├── loc-machine-city.png
        ├── loc-mage-tower-display.png
        ├── loc-mage-tower.png
        ├── loc-pond-display.png
        ├── loc-pond-display.webp
        ├── loc-pond.png
        ├── loc-prog-career.png
        ├── loc-prog-career.webp
        ├── loc-prog-courses.png
        ├── loc-prog-courses.webp
        ├── loc-prog-education.png
        ├── loc-prog-education.webp
        ├── loc-prog-projects.png
        ├── loc-prog-projects.webp
        ├── loc-prog-skills.png
        ├── loc-prog-skills.webp
        ├── loc-tavern.png
        ├── loc-tavern.webp
        ├── magic-pointer-display.png
        ├── magic-pointer.png
        ├── mech-pointer.png
        ├── runners-3.png
        ├── ui-board-display.png
        ├── ui-board.png
        ├── wooden-pointer-display.png
        └── wooden-pointer.png
```

The tree lists project files, not Git internals or local workspace metadata. Preserve existing paths and architectural boundaries. Owner-supplied portrait and generated Start button display assets live in `assets/ui/`.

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
- Target cold load and stage-to-stage transitions under 3 seconds on a normal connection. A Base Loader must still wait for the requested area to decode; optimize images and avoid blocking external scripts.
- Maintain structural integrity from 360px through 1920px, including 360–480px portrait, 768×1024px tablet, and 1440×900px-and-above desktop layouts.
- Keep HTTPS resources free of passive and active mixed content. Never embed credentials, access tokens, or secrets.
- Use an automated fallback for missing translation keys. Declare UTF-8 so Kazakh glyphs render correctly.
- Render crisp HTML/CSS text for location cards and the Contact/Privacy board over `assets/map/ui-board-display.png`; never bake text into image assets.
- Render the supplied owner photo from `assets/ui/avatar-owner.webp` in both circular badges. Fall back to PNG, then to the TN monogram if neither photo can load.

### Interaction and highlight architecture

- **Model and controller:** `js/data/locations.js` owns route IDs, artwork and WebP alternatives, stage-relative pointer geometry and SVG path data. `js/app.js` handles preloading, rendering, localization and interaction binding. `js/router.js` owns the in-memory route stack, board state and navigation guard.
- **Start and travel:** On first paint, the Start Screen shows the portrait or TN monogram, title without a subtitle, Brain switcher, and compact painterly storm-cloud Start button. Two 68%-wide banks (`cloud-left-display` and `cloud-right-display`, WebP with PNG fallback) cover the screen. They part while the welcome overlay fades, and sweep closed before the welcome controls return. The 1.2-second outward and 0.9-second inward sweeps remain visible with reduced motion. The toolbar returns after the banks finish parting. Only Starting Fork and toolbar assets warm in the background. When needed, the Base Loader shows three runners, progress and status without a portrait or title, waits at least one second, and decodes the requested scene and its gallery photos together.
- **Three forks:** The Starting Fork uses `bg-main-fork.png` and tilted wooden signs (`wooden-pointer-display.png`). The outer Programmer fork uses `bg-programmer-fork` and `mech-pointer.png`. The outer Hobby fork uses `bg-hobby-fork-display` and `magic-pointer-display.png`. All share a centered 16:9 stage with cover-positioned artwork, a narrow-screen width override and a native-image-width cap. Keep pointer placement and sizes relative to the stage. Real sign buttons support keyboard activation; decorative landmark shapes mirror the highlight and can be clicked without adding tab stops.
- **Programmer inner districts:** Education, Courses, Skills, Projects and Career use their respective `loc-prog-*` scenes. `loc-machine-city.png` is retained on disk but is not routed. The model's `objectControl` flag selects a single interactive SVG silhouette with its existing `d`, `role="button"`, `tabindex="0"`, and localized `aria-label`. Click, tap, Enter and Space open the board. There is no gem or hint caption. The SVG path uses a gold `--hl-*` outline and a three-second CSS opacity wink at idle. Hover, focus-visible and press replace the wink with a steady full glow; opening the board hides it. Education targets the study benches, Skills the equipped workbench, and Career the telescope and its pedestal. Do not duplicate paths or add JavaScript idle timers.
- **Hobby inner locations:** Tavern, Mage Tower, Pond and Arena use the same direct SVG object control as the Programmer districts, with silhouettes for the Tavern gaming table, spellbook, Pond water surface and boxing ring. All nine destinations use the shared three-second gold wink, even with reduced motion, using CSS keyframes, with native focus rectangles suppressed and a steady gold glow for keyboard focus. No destination uses a gem or hint caption. The legacy gem artwork is retained but not loaded.
- **Boards and navigation:** Destinations arrive with the board closed. The shared dialog can also be toggled with Contact. Back closes a board before popping the route, Home closes the board or preview and returns to the Start Screen, and Back from the Starting Fork also returns to the Start Screen. Escape closes the preview first, then the language menu or board. Focus returns to the scene control on close. Locale changes update the active scene and any open board without changing routes, and restore board scroll.
- **Board media:** The eight non-Projects destinations use locally stored Wikimedia Commons visuals and an in-board preview. Their photos are co-loaded and decoded with the destination and reused in the gallery. Quest Log boards use bold leads, scannable bullets and skill pills. Projects uses text-only Quest Cards; on other destination boards Escape dismisses the gallery lightbox first. Contact includes a collapsed `<details>` credits list after the privacy statement. Never preload galleries at startup or with any other destination.
- **Cache busting:** `index.html` currently versions `css/main.css`, `css/animations.css`, and `js/app.js` with `?v=` (currently 18 for both stylesheets, app, router, location model and localization requests). Increment the relevant `?v=` when changing styles or scripts; if editing an unversioned stylesheet or module import, version its own URL too so it can refresh independently.

## 5. Owner Data & Privacy Guardrails

- **Mandatory:** Every coding agent must read `OWNER_BIO.md` before populating or updating `README.md` or `translations/{kz,ru,en}.json`.
- Map biography text only from verified `OWNER_BIO.md` content. Never invent biographical facts, academic metrics, achievements, projects, reading lists, or other personal details.
- If a field is blank, use an explicit `[TODO: Fill in from OWNER_BIO.md]` placeholder.
- Never include restricted personal data: phone numbers, home/residential addresses, national IDs, passport scans, biometric identifiers, GPA/grades, official transcripts, banking records, or images of third parties.
- Public contact information may include only the verified profile data in `OWNER_BIO.md` and must retain the explicit privacy statement: no tracking cookies, telemetry storage, or personal identity harvesting.

## 6. Definition of Done

- [x] FR1: First paint is the Start Screen over closed clouds, with the portrait/monogram, title, a localized black-cloud Start button and Brain language control, and no subtitle or progress bar.
- [x] FR2: All three cover-fit forks use model-driven, stage-relative wood, magic or mech pointers.
- [x] FR3: Start fades the welcome controls and parts the full-bleed clouds after Starting Fork readiness. Each subsequent destination uses the title-free Base Loader with three runners, progress and status.
- [x] FR4: The outer Programmer fork opens five district scenes with separate verified boards. Each district uses one accessible SVG object control with a gold outline that winks every three seconds at idle (including with reduced motion), stays fully lit on hover, focus and press, and hides when the board opens. There is no gem or caption.
- [x] FR5: Each Hobby scene opens without a board. Its one localized SVG object control opens the correct board by click, tap, Enter or Space. Verify the three-second wink, steady hover/focus glow, no rectangular outline, and board-open suppression.
- [x] FR6: Brain control switches kz/ru/en without resetting route/state and updates all required labels.
- [x] FR7: Public contacts and the explicit privacy statement are present.
- [x] FR8: Back closes an open board before popping the route and returns to the Start Screen from the Starting Fork. Home closes the board or lightbox and returns directly to the Start Screen. Both return paths close the banks before revealing the welcome controls.
- [x] NFR1: Warm only the Starting Fork and toolbar in the background. Each Base Loader run lasts at least 1 second and waits for the one target scene and its gallery images to decode (12s fetch deadline per image; failures keep the current route and allow retry). Preserve original bitmaps and prefer high-quality WebP only for the largest scenes.
- [ ] NFR2: Layout works from 360px–1920px and controls have 44px minimum targets.
- [ ] NFR3: All controls support Tab/Enter, have `aria-label`, and images have accurate `alt`.
- [x] NFR4: Owner facts come only from `OWNER_BIO.md`; restricted data and fabrication are absent.
- [ ] NFR5: HTTPS has no mixed content and source contains no secrets.
- [x] NFR6: Three UTF-8 dictionaries have identical keys and localized content; missing keys warn and fall back to English. Locale changes preserve route, modal and scroll.
- [x] Exact paths remain intact; no prohibited runtime or dependency is added.
- [x] Updated stylesheet and script URLs are cache-busted in their referring tags or imports.
- [ ] Local HTTP serving and InfinityFree `htdocs` deployment are validated.

- [x] Start Screen and cloud sweeps verified in Chromium at 1920×1080, 1440×900 and 360×640 in en, ru and kz. Verified full coverage, keyboard focus, and hover/press behavior.
- [ ] Object controls, modal focus trapping, Escape, focus restoration, 44px targets and reduced motion pass keyboard QA.
- [ ] Verify all seven specified viewports, cold Fast 3G, asset failures and no unexpected HTTP errors.

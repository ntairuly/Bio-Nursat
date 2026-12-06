# Interactive RPG-Map Personal Bio Website

**KBTU Software Engineering TSIS #01**

## Overview

This project is a static, client-side MVC personal biography website presented as an interactive RPG-style map. Visitors explore verified academic background, public projects, and hobbies through road forks and themed locations. It uses semantic HTML5, CSS3, Vanilla JavaScript ES6+, external UTF-8 localization dictionaries, and local image and font assets. It has no backend, database, authentication, or external runtime dependency.

## Author & hosting

- **Author:** Tairuly Nursat
- **GitHub:** <https://github.com/ntairuly>
- **Live demo:** No verified InfinityFree URL is recorded.

## Key Interactive Features

- The site opens immediately on overlapping, full-bleed cloud banks, with a centered owner portrait (WebP → PNG → TN monogram), title (no subtitle), Brain language switcher, and a compact painterly storm-cloud Start button. Only Starting Fork and toolbar artwork warm in the background. Start fades the welcome overlay as the banks sweep apart over 1.2 seconds, then reveals the toolbar. Back from the Starting Fork or Home closes the banks over 0.9 seconds before fading the welcome controls back in. Both sweeps remain visible with reduced motion.
- Three forks share a responsive, cover-fit stage: tilted wooden signs at the Starting Fork, mechanical plaques in the Programmer fork, and magic plaques in the Hobby fork.
- Education, Courses, Skills, Projects and Career open with the board closed. Click or tap the outlined object, or focus it and press Enter or Space, to read its board.
- The four Hobby signs lead to Games (Tavern table), Books (Mage Tower spellbook), Swimming (Pond water) and Boxing (Arena ring). All nine gold SVG object outlines pulse every three seconds at idle even with reduced motion, stay bright on keyboard focus, and disappear while a board is open. There is no gem marker or hint caption. Escape closes the board and returns focus to its scene control.
- The Base Loader uses `bg-loading.webp` (PNG fallback) with three running characters from `runners-3.png`, progress, and status for at least one second whenever it runs. It loads one target area at a time, decoding inner scenes and their board photos together before entering.
- Fixed top-right brain icon for Kazakh (`lang="kk"`, dictionary `kz.json`), Russian (`ru`), and English (`en`) switching without resetting route state.
- Back closes the board before stepping back through the forks; Back from the Starting Fork and Home from anywhere return to the Start Screen; Home also closes the board or photo preview. Contact toggles the Contact/Privacy board.
- RPG Quest Log boards use scannable micro-blocks, skill pills, text-only project cards, and 15 local WebP gallery visuals across eight boards with a lightbox. Escape closes the lightbox before the board. Image credits stay in a collapsed Contact & Privacy accordion beneath the statement on tracking, telemetry, and personal data.

## Project Structure

```text
./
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

Location cards and the Contact/Privacy board render live HTML/CSS text over `assets/map/ui-board-display.png`; text is never baked into images.

Contact & Privacy uses the same portrait as the Start Screen.

Original bitmaps remain at their historical paths. The model selects display variants and prefers WebP where mapped, with PNG fallbacks. `loc-machine-city.png` is retained but not used as a scene; all five Programmer districts use `loc-prog-*` artwork. The browser entry point versions both stylesheets and the application module with `?v=` cache-busting parameters.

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
5. Open the HTTPS subdomain and verify the cloud entrance, all three forks, all nine destinations, destination boards and photo previews, transitions, Back/Home controls, and language switching.
6. Confirm the certificate is active and that the browser reports no mixed-content resources.

## Licenses & Attribution

| Component | Attribution and terms |
|---|---|
| Inter variable font (three local Fontsource 5.3.0 subsets) | The Inter Project Authors; [SIL Open Font License 1.1](./assets/fonts/OFL.txt). |
| Owner portrait (both encodings) and biography | Tairuly Nursat; all rights reserved. |
| Generated art: display cloud banks, loading and Programmer scenes, Tavern, portrait frame, mechanical plaque, runners, storm-cloud Start button and legacy hotspot | OpenAI ImageGen for this project; no separate third-party license supplied. Display encodings carry the source attribution. |
| Original cloud banks, Starting Fork, Hobby fork and locations other than Tavern, retained Machine City, wooden and magic pointers, parchment board | Author / custom artwork; repository's historical attribution is MIT. |
| Toolbar icons (Back, Home, Contact and Brain, including display copies) | Supplied project artwork; no distinct creator or license for these icons is documented. |

### Board image credits

The local WebP files were cropped where needed, resized, or converted for the boards and retain the source licenses or public-domain designations shown below. They load with their individual destination, not during startup. On-site credits are in the Contact & Privacy accordion.

| Local file | Section | Author and source | License | Source permission block |
|---|---|---|---|---|
| [assets/board/education-kbtu.webp](./assets/board/education-kbtu.webp) | Education | [Matti Blume](<https://commons.wikimedia.org/wiki/File:Kazakh-British_Technical_University,_Almaty_(P1180218).jpg>) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Licensing → Creative Commons Attribution ShareAlike block (4.0 selected) |
| [assets/board/binary-tree.webp](./assets/board/binary-tree.webp) | Courses | [Derrick Coetzee; SVG reworked by Booyabazooka and Inductiveload](https://commons.wikimedia.org/wiki/File:Binary_search_tree.svg) | [Public Domain](https://creativecommons.org/publicdomain/mark/1.0/) | Licensing → public-domain release |
| [assets/board/single-board-computer.webp](./assets/board/single-board-computer.webp) | Courses | [Jwrodgers](https://commons.wikimedia.org/wiki/File:RaspberryPi.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) | Licensing → CC BY-SA 3.0 block |
| [assets/board/coding.webp](./assets/board/coding.webp) | Skills | [Free-Photos (Pixabay)](https://commons.wikimedia.org/wiki/File:ComputerProgrammer.jpg) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Licensing → Pixabay / CC0 dedication |
| [assets/board/keyboard.webp](./assets/board/keyboard.webp) | Skills | [Joe lope](https://commons.wikimedia.org/wiki/File:Computer_keyboard.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Licensing → CC BY-SA 4.0 block |
| [assets/board/data-centre.webp](./assets/board/data-centre.webp) | Career | [korel3 (aaronk on Flickr)](https://commons.wikimedia.org/wiki/File:Computer_server_rack.jpg) | [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/) | Licensing → CC BY-SA 2.5 block and Flickr review |
| [assets/board/server-racks.webp](./assets/board/server-racks.webp) | Career | [Argonne National Laboratory](https://commons.wikimedia.org/wiki/File:IBM_Blue_Gene_P_supercomputer.jpg) | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) | Summary → Permission (Reusing this file) |
| [assets/board/chess.webp](./assets/board/chess.webp) | Games | [Alan Light](https://commons.wikimedia.org/wiki/File:ChessSet.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) | Licensing → CC BY-SA 3.0 block |
| [assets/board/dice.webp](./assets/board/dice.webp) | Games | [Clément Bucco-Lechat](https://commons.wikimedia.org/wiki/File:Set_of_roleplaying_dice.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) | Licensing → CC BY-SA 3.0 block |
| [assets/board/old-books.webp](./assets/board/old-books.webp) | Books | [Lin Kristensen](https://commons.wikimedia.org/wiki/File:Books_of_the_Past.jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | Licensing → CC BY 2.0 block |
| [assets/board/open-books.webp](./assets/board/open-books.webp) | Books | [Hh1718](https://commons.wikimedia.org/wiki/File:Open_books_stacked.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Licensing → CC BY-SA 4.0 block |
| [assets/board/pool-lanes.webp](./assets/board/pool-lanes.webp) | Swimming | [Rufino Uribe](https://commons.wikimedia.org/wiki/File:Competition_swimming_pool_block.jpg) | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) | Licensing → CC BY-SA 2.0 block and Flickr review |
| [assets/board/front-crawl.webp](./assets/board/front-crawl.webp) | Swimming | [U.S. Army / Fort Sill (photographer uncredited)](https://commons.wikimedia.org/wiki/File:FrontCrawlSwimming.JPG) | [Public Domain (U.S.)](https://www.govinfo.gov/link/uscode/17/105) | Public-domain notice immediately after the Fort Sill source |
| [assets/board/boxing-gloves.webp](./assets/board/boxing-gloves.webp) | Boxing | [Petey21](https://commons.wikimedia.org/wiki/File:Pair_of_boxing_gloves.jpg) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Licensing → CC0 dedication |
| [assets/board/boxing-ring.webp](./assets/board/boxing-ring.webp) | Boxing | [Carlos Pacheco](https://commons.wikimedia.org/wiki/File:Boxing_ring_at_Gleason%27s_Gym.jpg) | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) | Summary → Permission (Reusing this file) |

## Privacy Statement

This static website uses no tracking cookies, stores no telemetry, and performs no personal identity harvesting. Restricted personal data—phone numbers, home addresses, national IDs, passport scans, biometric identifiers, GPA/grades, official transcripts, banking records, and private photos of others—is excluded.

## Source of Owner Facts

All biography content in this document and future localization dictionaries must be mapped from `OWNER_BIO.md`. Agents must read that file before making such updates and must not invent facts.

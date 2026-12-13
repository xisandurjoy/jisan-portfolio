# Development status

## Phase 9 release

- Published the [portfolio repository](https://github.com/xisandurjoy/jisan-portfolio) to [GitHub Pages](https://xisandurjoy.github.io/jisan-portfolio/) from main at the root. Verified a successful Pages build and HTTP 200 from the public homepage, portrait, code, styles, and résumé. The earlier portfolio repositories were outside this release.
- Added canonical URLs, Open Graph metadata, Person structured data, a six-URL sitemap, and a project-level robots.txt. Host-wide crawl rules live at the GitHub Pages hostname root.
- Tested the portfolio under the repository subpath in Edge at 360, 390, 768, and 1,440px. Checked the portrait, loaded Inter font, project grid, navigation, screenshots, filter and case study interactions, Playground controls, palette, leadership controls, and fixed WhatsApp button. Checked all five case-study routes and the missing-project fallback. The browser reported no first-party asset or console errors locally. The served PDF matched the repository PDF byte for byte.
- Compared 55 public files with the Git commit, including the PNG, all five case studies, the résumé, and the SEO files. Edge passed the interaction suite using those verified public responses. Some direct requests to the GitHub Pages CDN returned HTTP 200 with empty bodies during the release check. Fresh requests returned the expected files.
- The staged scan found no common credential signatures. The published tree excludes the duplicate source portrait, old JPEG, test artifacts, and workspace files.
- FootballVerse and DineFlex returned HTTP 200 from Render. One Mart and EcomShop returned gateway or service errors, and PaboNaki timed out. The source links remain available. GitHub and WhatsApp responded successfully. LinkedIn returned HTTP 999 to the automated client.


## Design refinement

- Applied self-hosted Inter, smaller type, and a 1,200px content width across the homepage and case studies.
- Replaced the pinned showcase with a responsive featured grid and a compact, filterable project index. Existing verified screenshots, project links, case studies, perspective effects, and scroll reveals remain. PaboNaki uses its labeled illustration while a verified screenshot is unavailable.
- Switched to the supplied PNG at assets/images/profile.png. The live copy matches the original byte for byte and uses its 1,354 × 1,162 aspect ratio without cropping. Updated portrait metadata and removed the unused WebP variants.
- Verified the homepage in headless Microsoft Edge at 360, 390, 430, 704, 768, 1,024, and 1,440px. Checked all five case studies and the missing-project fallback at 390 and 1,440px. Confirmed image decoding, font loading, project filters and disclosure, menu, command palette keyboard shortcuts, portrait parallax, project tilt, lazy sorting startup, résumé delivery, and the fixed WhatsApp link. Observed no horizontal overflow or browser errors in the final run. Physical devices and other browsers remain untested.


## Phase 8 release pass

- Added a custom JA favicon, homepage Person JSON-LD, and social metadata. Case study titles and descriptions follow the selected project in the browser. Final canonical URLs, the sitemap, and absolute social image URLs await the hosting domain.
- Created 720px and 1280px WebP variants from the existing portrait. They are approximately 54 KB and 203 KB, compared with the 913 KB JPEG fallback. Project screenshots remain lazy-loaded.
- Avoided allocating the hero Canvas context on compact or reduced-motion layouts, batched reveal geometry reads, and respected offscreen animation pauses. Reserved clearance around the fixed WhatsApp button for menus, the palette, and mobile footer links.
- Reviewed desktop and mobile screenshots from hero through footer. Live Server and headless Edge checks passed at 1920, 1440, 1024, 768, 430, 390, and 360 pixels. No horizontal overflow or portfolio console errors were observed. The measured desktop startup recorded no initial layout shift.
- Rechecked the intro, hero image and movement, offscreen Canvas, cursor and magnetic buttons, mobile menu, showcase and filters, five case study routes, featured SVG diagrams, expertise, education, leadership, Playground, keyboard and touch interactions, palette focus, reduced motion, copy email, footer, and the direct WhatsApp link. Verified PDF viewing and a byte-for-byte download. The one-page CV still has selectable text and 11 verified link destinations.
- Ran 125 standalone sorting cases, a weighted-path comparison, and 75 maze searches. Checked HTML references and JS imports, and scanned 40 public source files for common secret signatures, unsafe JavaScript execution, and excluded content. Representative text contrast passed 4.5:1.

## Public link checks

The browser verified the configured demo, GitHub, and LinkedIn URL destinations. Read-only HTTP checks on December 13, 2026 reached the [GitHub profile](https://github.com/xisandurjoy) with HTTP 200. [LinkedIn](https://www.linkedin.com/in/jisandurjoy13/) returned HTTP 999 to the automated client.

| Demo | HTTP probe result |
| --- | --- |
| [FootballVerse](https://footballverse-dxr0.onrender.com/) | Timeout on three attempts |
| [DineFlex](https://dineflex.onrender.com/) | Timeout on three attempts |
| [PaboNaki](https://pabonaki.onrender.com) | Timeout on three attempts |
| [One Mart](https://one-mart.onrender.com) | HTTP 502 on three attempts |
| [EcomShop](https://ecomshop-1.onrender.com) | Timeout on three attempts |

These observations describe the check window. Demo links keep their supplied destinations and the site points visitors to source code while Render is starting or unavailable. The [project audit](PROJECT_AUDIT.md) records earlier observations.



## Phase 7 deliverables and verification

- Created the single-page, single-column résumé at `assets/cv/Md_Jisan_Ahmed_CV.pdf` using confirmed profile, education, project, and leadership data. Rendered and visually inspected the A4 page with Poppler. Programmatically verified selectable text and all 11 clickable destinations.
- Enabled Download CV and View Résumé on the portfolio and in the command palette. Live Server returned the PDF with the correct MIME type. Byte-verified four browser downloads, including an emulated mobile touch download and palette downloads from the homepage and a case study. Verified that View Résumé opens the PDF in a separate tab.
- Updated the contact section with location, availability, magnetic actions, and copy-email feedback. Verified the clipboard contents in Edge. Both pages display the automatically calculated copyright year and provide footer links and Back to top controls.
- Checked the floating WhatsApp link, footer navigation, and layout at 1440, 768, 390, and 360 pixels in headless Edge. No horizontal overflow or portfolio console errors were observed. Physical devices and other browsers remain untested.


## Phase 6 deliverables

- The Playground contains four expandable exhibits. Each exhibit loads its module on first opening and keeps its state while the page remains loaded.
- The sorting exhibit runs Bubble, Selection, Insertion, Merge, and Quick Sort with random data, dataset and speed controls, Start, Pause, Resume and Reset, comparisons, swaps, main-array writes, and time and space complexity.
- The pathfinding exhibit runs BFS, Dijkstra, and A* on an editable grid with moving endpoints, walls, weighted terrain, mazes, visited cells, shortest routes, and keyboard controls. BFS minimizes moves. Dijkstra and A* minimize terrain cost.
- The Canvas particle field offers attraction, repulsion, density, strength, Filaments, Trails, and Points, along with pause and reset. Sorting, search animation, and particle animation suspend while closed or offscreen. Reduced motion completes algorithm results immediately and starts the particle field paused.
- The allowlisted portfolio terminal supports all ten requested commands, session-only history, unique-prefix completion, and touch shortcuts.
- The command palette works on the portfolio and case study pages through Ctrl+K, Cmd+K, or the search button. It searches sections, projects, technologies, and exhibits, and links to GitHub, LinkedIn, Contact, and the résumé request.

## Phase 6 verification

- Ran 530 sorting and operation-replay cases, including empty, sorted, reverse, duplicate and randomized arrays. Checked 240 searches against an independent shortest-path reference and verified 120 generated mazes were connected between their selected endpoints.
- Served the portfolio through VS Code Live Server and tested in headless Microsoft Edge at 360, 390, 704, 768, 1024, 1440, and 1920 pixels. Observed no horizontal overflow or portfolio console errors. The checked desktop launch recorded zero initial layout shifts.
- Verified lazy exhibit imports, all five sorts and three search modes in the browser, path controls, sort pause and resume, offscreen and closed-exhibit animation behavior, particle modes and controls, all ten terminal commands, unknown input handling, history, autocomplete, palette keyboard navigation, and reduced motion.
- Verified case study and technology navigation, hidden project recovery from a filtered collection, résumé and Contact routing, and a directly linked mobile exhibit. Checked the GitHub and LinkedIn destinations through intercepted browser navigation.
- Smoke-tested the intro, hero portrait and Canvas, project links and filters, case study architecture, expertise selection, education and leadership rendering, and the fixed WhatsApp link. JavaScript syntax and representative contrast checks passed.

## Earlier deliverables

The portfolio includes the cinematic hero, ten audited projects and five case studies, a 48-technology expertise explorer, the Southeast University academic timeline, and the Beyond the Code athletics experience. The [project audit](PROJECT_AUDIT.md) records repository evidence and external demo observations.

## Pending

- Physical-device and cross-browser verification, plus dedicated performance profiling.
- Additional public captures for PaboNaki, One Mart, and EcomShop when their supplied demos respond.

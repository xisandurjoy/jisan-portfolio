# Md Jisan Ahmed · Portfolio

A static portfolio for Md Jisan Ahmed, a Computer Science and Engineering student in Dhaka, Bangladesh. The site includes his profile, selected software projects, technical skills, education, football leadership, and contact information. The cinematic intro plays once per browser session. The hero uses an interactive Canvas background on desktop and a static background for touch and reduced-motion settings.

## Preview with VS Code Live Server

1. Open the `Jisan-Portfolio` folder in VS Code.
2. Open `index.html`.
3. Right-click the editor and choose **Open with Live Server**, or click **Go Live** in the status bar.

The site uses native JavaScript modules, so preview it over HTTP. There is no build or dependency installation step.

The featured projects use a two-column layout on larger screens and stack on phones. The All projects index includes all ten entries and category filters. The site serves Inter from the local font files and uses the original PNG at `assets/images/profile.png`.

Open **Expertise** to browse the technology constellation or the mobile category picker. The **Run Request** demonstration uses sample data inside the page.

## Playground and search

Open **Playground** and expand an exhibit to load it. The sorting exhibit can replay a dataset with a different algorithm using **Reset**. The pathfinding grid supports mouse, touch, and keyboard input. Use its brush selector to move endpoints, draw walls, or add weighted terrain. BFS minimizes moves, while Dijkstra and A* minimize terrain cost.

The Canvas particle field responds to pointer movement or arrow keys when focused. The exhibits pause offscreen, and reduced-motion mode shows sorting and path results immediately and leaves the particle field paused until you press **Play**.

Open the command palette with **Ctrl+K**, **Cmd+K**, or the header search button. It searches sections, projects, technologies, and experiments from the home page or a case study. The separate Developer Terminal accepts portfolio commands and provides command history, Tab completion for a unique prefix, and touch shortcuts.


## Project structure

| Path | Contents |
| --- | --- |
| `index.html` and `case-study.html` | Portfolio and case study entry points |
| `css/` | Reset, design tokens, section layout, components, motion, and breakpoints |
| `js/` | Content data, initialization, navigation, project showcase, project data, case studies, diagrams, local demos, intro and reveal motion, hero Canvas, pointer effects, the expertise explorer, lazy Playground exhibits, and the command palette |
| `assets/` | Portrait, SVG icons, and designated folders for project media, fonts, and the résumé |
| `docs/` | Project plan, content inventory, source audit, and development status |

Update profile content in `js/data.js`, project records in `js/project-data.js`, and technology entries and evidence in `js/expertise-data.js`. The case study URLs use `case-study.html?project=<project-id>`. See [PROJECT_AUDIT.md](docs/PROJECT_AUDIT.md) for verified features and demo availability. Sync the matching HTML fallback and metadata when the profile or contact details change. The résumé PDF is at `assets/cv/Md_Jisan_Ahmed_CV.pdf`. The homepage and command palette offer download and browser-view actions.

## Deployment

The [live portfolio](https://xisandurjoy.github.io/jisan-portfolio/) is served by GitHub Pages. The [public repository](https://github.com/xisandurjoy/jisan-portfolio) publishes directly from main, at the repository root. GitHub Pages serves the HTML, CSS, JavaScript, and assets as static files. The root .nojekyll file disables Jekyll processing.

The [sitemap](https://xisandurjoy.github.io/jisan-portfolio/sitemap.xml) lists the homepage and five case studies. The project publishes its robots.txt under the repository URL. Crawl rules for the GitHub Pages hostname are read from the host root.

See [Development status](docs/DEVELOPMENT_STATUS.md) for release checks and external demo availability.

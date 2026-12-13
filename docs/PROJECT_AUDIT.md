# Phase 3 project audit

Reviewed December 13, 2026. The audit used shallow, read-only snapshots of the ten relevant public repositories. The review covered available README files, build manifests, source, database settings, and checked-in deployment files. The public demo checks were anonymous browser visits. No forms, account changes, queue entries, game rooms, orders, or payment requests were submitted.

## Featured projects

### FootballVerse

- **Build and deployment.** Maven and Java 21 package Spring MVC, Spring Data MongoDB, and WebSocket support. The frontend manifest specifies React, TypeScript, Vite, Tailwind CSS, and the STOMP client. A multi-stage Dockerfile builds the frontend into the Java app. The Render blueprint defines a Docker service with a health check. [Source snapshot](https://github.com/xisandurjoy/FootballVerse/tree/ab5697901be9b235edf6bebb8a0f2002a913ca0e)
- **Source verified.** `RoomController` and `RoomService` implement create, join, lobby readiness, formation settings, dice, drafting, rearrangements, and authenticated room snapshots. `DraftEngine`, `Availability`, and `HistoricalCatalog` use the supplied World Cup and European Cup/UCL datasets and validate eligible slots. `TeamRatings`, `MatchEngine`, and `Tournament` calculate ratings and simulate knockout play and shootouts. [Game and room source](https://github.com/xisandurjoy/FootballVerse/tree/ab5697901be9b235edf6bebb8a0f2002a913ca0e/src/main/java/com/footballverse)
- **Data and recovery.** `MongoRoomStore` uses revision-checked replacements for room aggregates. The historical catalog stores normalized players, squads, and season records. The browser hook reconnects to STOMP and refreshes a room snapshot, and the server checks guest membership for room updates. The local memory store is an alternative and cannot restore a room after restart. Dataset coverage and image rights are described by the repository. The audit did not execute a draft or simulate a live disconnection. [Frontend and recovery](https://github.com/xisandurjoy/FootballVerse/blob/ab5697901be9b235edf6bebb8a0f2002a913ca0e/frontend/src/hooks/useRoom.ts)

### DineFlex

- **Build and deployment.** The Maven app uses Java 21, Spring MVC, Thymeleaf, Spring Security, Spring Data MongoDB, validation, WebSocket support, and ZXing. The Dockerfile includes a health check. The README documents Render setup for a demo. [Source snapshot](https://github.com/xisandurjoy/DineFlex/tree/074614bbb7efcc4552341f9ae74b3164e754f935)
- **Source verified.** `PublicPages`, `QueueWorkspace`, `Queues`, and `QrCodes` implement QR registration, walk-ins, private serial tracking, staff and TV views, selection and calling of multiple entries, next call, recall, skip, cancellation, and registration pause. Both registration paths use a tenant and business-day counter. `TenantData` scopes MongoDB reads by restaurant. [Queue service](https://github.com/xisandurjoy/DineFlex/blob/074614bbb7efcc4552341f9ae74b3164e754f935/src/main/java/com/dineflex/dineflex/service/Queues.java)
- **Announcements.** `tv-announcements.js` schedules new calls, repeats, recalls, and upcoming serials. `tv-voice.js` supports recorded Bangla audio and browser speech fallback. The browser needs an explicit sound-enable action. The public site uses Durbin Bangla branding. The screenshots show its public demonstration, with no claim of commercial adoption. Live audio, staff access, and queue mutation were outside the browser review. [TV assets](https://github.com/xisandurjoy/DineFlex/tree/074614bbb7efcc4552341f9ae74b3164e754f935/src/main/resources/static/assets)

### PaboNaki

- **Build and deployment.** Maven packages Java, Spring Boot, Spring Security, MongoDB, mail, validation, and JJWT. The deployed Java container includes separate customer and admin interfaces built with HTML, CSS, and vanilla JavaScript. The Render blueprint points to the backend Dockerfile. [Source snapshot](https://github.com/xisandurjoy/PaboNaki/tree/5e45bf3d8adc39c0d6280c1499d2e9943acdb430)
- **Source verified.** The browser store and REST controllers implement catalog, cart, customer registration and login, admin roles, stock and order handling, account and admin views, registration OTP, and password reset. `ApiController` conditionally decrements stock and validates provider callback data before updating payment status. [Backend source](https://github.com/xisandurjoy/PaboNaki/tree/5e45bf3d8adc39c0d6280c1499d2e9943acdb430/backend/src/main/java/com/pabonaki)
- **Configuration-dependent paths.** `IntegrationController` and `IntegrationService` contain token verification for Google sign-in, Gemini assistance, configured email delivery, Cloudinary upload, SSLCommerz initialization and validation, and Pathao shipping calls. Their presence in code does not establish configured production credentials, completed payments, or delivered orders. Gateway, courier, mail, and AI behavior were not exercised. [Integration source](https://github.com/xisandurjoy/PaboNaki/blob/5e45bf3d8adc39c0d6280c1499d2e9943acdb430/backend/src/main/java/com/pabonaki/integration/IntegrationService.java)

## Additional public projects

| Project | Source verified | Scope or limits |
| --- | --- | --- |
| [One Mart](https://github.com/xisandurjoy/One_Mart/tree/60298b3b5cd48a1dda9dbdb944b0f40a78fdfb61/onemart-express) | Maven, Spring Boot, Spring Security, Thymeleaf, JPA, MySQL and H2. Product variants and customization, cart, checkout, coupons, orders, admin controllers, and Docker. | The bKash adapter and mail/OAuth code are present. No configured provider or transaction was verified. |
| [EcomShop](https://github.com/xisandurjoy/ecomshop/tree/339e445c8037cc9d0cad2c2b0123cbca819eaea5/ecomshop-final) | Spring Boot, MongoDB, JavaScript, Maven, and Docker. Product, authentication and order controllers, browser cart, account roles, and stock handling. | Source review only for order processing. No gateway or fulfillment claims. |
| [Event Management and Booking System](https://github.com/xisandurjoy/Event-Management-and-Booking-System/tree/6a410dca0c51253fb5531542995fad538bd2a375/Event-Management-Systems-main) | Spring Security, JPA, MySQL and H2 profiles, Thymeleaf and Bootstrap. Booking and custom package services, overlap checks, role workspaces, payments as records, staff and client operations. | No live demo supplied. Payment tracking does not establish gateway settlement. |
| [SwiftPay](https://github.com/xisandurjoy/swiftpay/tree/c7fe293e5ec045ed9700b0131f639eb1c6a0692c) | JavaFX/FXML screens and controllers, JDBC services, Maven, MySQL schema, user and transaction records. | Educational wallet simulation. README “Coming Soon” items were excluded. |
| [Hotel Booking Management System](https://github.com/xisandurjoy/Hotel-Booking-Management-System/tree/d78df24cdaf8ed3a170a1534aa885f4cae02a362) | Maven, Spring MVC, Thymeleaf, JPA and MySQL configuration. Guest and booking records and a booking date validator. | Limited to the workflows seen in controllers, templates, and persistence code. No project README found. |
| [Library Management System](https://github.com/xisandurjoy/Library-Management-System/tree/9bd838eb87dd0d4439541d7d8c217dbd56754fc9) | Maven, Spring MVC, Thymeleaf, JPA and MySQL. Book and member add, list, edit and delete workflows. | No circulation, reservation or lending claims. No project README found. |
| [Student Management System](https://github.com/xisandurjoy/Student-Management-System/tree/c06347ec9f9a1035db97a13e989232a3a8b6cdee) | Maven, Spring MVC, Thymeleaf, JPA and MySQL. Source and templates implement student-record management. | Basic CRUD scope. No project README found. |

Only source-backed capabilities appear in the public collection. Provider setup instructions, roadmap items, and production-scale claims were treated as documentation only. Empty, duplicate portfolio, and private repositories were excluded.

## Anonymous live demo checks

| Demo | Result in Edge | Published capture |
| --- | --- | --- |
| [FootballVerse](https://footballverse-dxr0.onrender.com/) | HTTP 200 on public landing and room setup pages. | Desktop landing and room setup, mobile landing |
| [DineFlex](https://dineflex.onrender.com/) | HTTP 200 on public landing and demo registration pages. | Desktop landing and empty registration form |
| [PaboNaki](https://pabonaki.onrender.com) | Render loading page or HTTP 503 on both checks. | Original illustration |
| [One Mart](https://one-mart.onrender.com) | HTTP 502 after a startup response on the first check and HTTP 502 on retry. | Awaiting a healthy public screen |
| [EcomShop](https://ecomshop-1.onrender.com) | Render loading page or HTTP 503 on both checks. | Awaiting a healthy public screen |

These observations describe the review window. The supplied URLs remain available in the portfolio with a startup note, and the case studies record the observed errors. The five captured images are WebP files under `assets/images/projects/` and contain public interfaces only.

## Security follow-up

- Library and Student Management System track nonempty database login defaults in configuration. Move those values to environment-backed configuration and rotate any credentials that were reused outside local development. Review SwiftPay’s static JDBC configuration before running it against anything beyond a local test database.
- Keep seeded users and demo access tied to test environments. Review the active settings before hosting real queue, account, or order data. Keep PaboNaki’s JWT signing material and provider credentials in deployment-managed secrets, and validate gateway and courier behavior in a sandbox before enabling real transactions.
- The review did not run an exploitation test or inspect deployed secret values. No credentials, tokens, passwords, or environment values were copied into the portfolio.

## Phase 4 expertise evidence

Checked two implementation details at the audited FootballVerse revision for the expertise explorer.

- The offline portrait cache utility is implemented in Python and runs separately from the game server. The expertise explorer associates Python with this tooling. [Python portrait utility](https://github.com/xisandurjoy/FootballVerse/blob/ab5697901be9b235edf6bebb8a0f2002a913ca0e/datasets/tools/enrich_portraits_v4.py)
- The Dockerfile uses Node.js to build the frontend and ships a Java runtime for the web service. The expertise explorer associates Node.js with the frontend build stage. [FootballVerse Dockerfile](https://github.com/xisandurjoy/FootballVerse/blob/ab5697901be9b235edf6bebb8a0f2002a913ca0e/Dockerfile)

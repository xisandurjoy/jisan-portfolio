const event = "event-management-and-booking-system";
const hotel = "hotel-booking-management-system";
const library = "library-management-system";
const student = "student-management-system";

export const categories = [
  { id: "languages", name: "Programming Languages", label: ["Programming", "languages"], icon: "M8 4 3 9l5 5m4-10 5 5-5 5m-2 2 2-14" },
  { id: "frontend", name: "Frontend Development", label: ["Frontend"], icon: "M3 4h14v12H3zM3 7h14m-9 4-2 2 2 2m4-4 2 2-2 2" },
  { id: "backend", name: "Backend Development", label: ["Backend"], icon: "M4 3h12v5H4zm0 9h12v5H4zm2-6h2m-2 9h2" },
  { id: "database", name: "Database Management", label: ["Databases"], icon: "M4 5c0-3 12-3 12 0s-12 3-12 0v10c0 3 12 3 12 0V5M4 10c0 3 12 3 12 0" },
  { id: "desktop", name: "Desktop Application Development", label: ["Desktop"], icon: "M3 4h14v10H3zm7 10v3m-5 0h10" },
  { id: "deployment", name: "DevOps and Deployment", label: ["Deployment"], icon: "M3 9l7-5 7 5-7 5zm0 3 7 5 7-5" },
  { id: "fundamentals", name: "Computer Science Fundamentals", label: ["CS", "fundamentals"], icon: "M4 4h4v4H4zm8 8h4v4h-4zm-6-4v6h6m2-2V6H8" },
  { id: "ai", name: "AI and Emerging Technologies", label: ["AI & emerging"], icon: "M10 2v3m0 10v3M2 10h3m10 0h3M5 5h10v10H5zm3 3h4v4H8z" },
  { id: "design", name: "Design and Hardware", label: ["Design &", "hardware"], icon: "m4 6 10-3 3 10-10 3zm0 10 4-1m8-9 2 2" },
];

const catalog = {
  languages: [
    ["java", "Java", "Implements domain logic, Spring web services and the SwiftPay desktop application."],
    ["javascript", "JavaScript", "Runs browser logic, updates interfaces and passes data between pages and APIs."],
    ["c", "C", "A procedural language for low-level memory, data and system programming."],
    ["cpp", "C++", "Supports systems programming and generic, object-oriented application code."],
    ["python", "Python", "A high-level language used for scripting and data work. FootballVerse uses it in an offline portrait utility."],
    ["typescript", "TypeScript", "Adds static types to JavaScript to check component and API contracts before runtime."],
  ],
  frontend: [
    ["html", "HTML5", "Structures browser pages with semantic elements, forms and media."],
    ["css", "CSS3", "Defines layout, typography and visual states across screen sizes."],
    ["vanilla-js", "Vanilla JavaScript", "Uses native browser APIs for UI logic, DOM updates and requests.", "Vanilla JS"],
    ["react", "React", "Builds state-driven interfaces from reusable components."],
    ["tailwind", "Tailwind CSS", "Provides utility classes for composing interface styles."],
    ["bootstrap", "Bootstrap", "Provides a responsive layout grid, styling utilities and interface components."],
    ["thymeleaf", "Thymeleaf", "Renders HTML templates on the server using application data."],
    ["responsive-design", "Responsive Web Design", "Adapts layout and controls to viewport and input changes.", "Responsive design"],
  ],
  backend: [
    ["spring-boot", "Spring Boot", "Configures and runs Java web applications with controllers, services and persistence."],
    ["spring-security", "Spring Security", "Applies authentication and access rules to protected Java applications."],
    ["spring-data-jpa", "Spring Data JPA", "Connects Java entities and repository operations to relational databases.", "Spring Data JPA"],
    ["node", "Node.js", "Runs JavaScript outside the browser. FootballVerse uses Node.js in its frontend build, while Java runs the web service."],
    ["express", "Express.js", "Organizes HTTP routing and middleware for Node.js services."],
    ["rest", "REST APIs", "Expose application operations and state through HTTP resources and responses."],
    ["jwt", "JWT Authentication", "Uses signed tokens to carry identity and authorization claims between requests.", "JWT auth"],
  ],
  database: [
    ["mysql", "MySQL", "Stores structured records and relationships in relational tables."],
    ["mongodb", "MongoDB", "Stores document-shaped data, including nested application state."],
    ["postgresql", "PostgreSQL", "A relational database with SQL, transactions and extensible data types.", "PostgreSQL"],
    ["sql", "SQL", "Defines relational schemas and reads, joins or changes records."],
    ["database-design", "Database Design", "Models how data is structured, related, indexed and updated.", "Database design"],
  ],
  desktop: [
    ["javafx", "JavaFX", "Builds desktop application windows, controls and event-driven interfaces."],
    ["jdbc", "JDBC", "Lets Java code connect to a relational database and issue SQL operations."],
    ["mvc", "MVC Architecture", "Separates data models, interface views and controller logic.", "MVC architecture"],
  ],
  deployment: [
    ["git", "Git", "Records changes to project files and preserves a navigable history."],
    ["github", "GitHub", "Hosts Git repositories and makes source and history available for review."],
    ["docker", "Docker", "Defines a consistent image and runtime environment for an application."],
    ["render", "Render", "Hosts web applications from repository or container builds."],
    ["vercel", "Vercel", "Hosts web frontends and supports preview deployments."],
    ["github-actions", "GitHub Actions", "Runs repository workflows for tasks such as checks, builds and releases.", "GitHub Actions"],
    ["maven", "Maven", "Declares Java dependencies and runs the build, test and packaging lifecycle."],
  ],
  fundamentals: [
    ["oop", "Object-Oriented Programming", "Models state and responsibilities in classes and interfaces.", "Object-oriented"],
    ["dsa", "Data Structures and Algorithms", "Chooses representations and procedures for solving recurring computational problems.", "Data structures"],
    ["dbms", "Database Management Systems", "Covers how databases manage storage, queries, consistency and concurrent changes.", "Database systems"],
    ["networking", "Computer Networking", "Covers how applications exchange data over protocols, connections and networks.", "Networking"],
    ["system-design", "System Design", "Organizes application components, storage and interfaces around a set of requirements.", "System design"],
  ],
  ai: [
    ["ml", "Machine Learning", "Uses examples or observations to train models for prediction or pattern discovery."],
    ["nlp", "Natural Language Processing", "Covers computational methods for working with human language.", "Language processing"],
    ["dl", "Deep Learning", "Uses multi-layer neural networks to learn representations from data."],
  ],
  design: [
    ["uiux", "UI/UX Design", "Shapes interaction flows, navigation and visual hierarchy around user needs."],
    ["figma", "Figma", "Supports interface design, prototyping and design collaboration."],
    ["arduino", "Arduino", "Provides microcontroller boards and tools for programmable hardware projects."],
    ["robotics", "Robotics", "Combines sensing, control and actuation to support physical tasks."],
  ],
};

// Reuse one pinned source per project and attach evidence at the file or audit level.
const snapshots = {
  footballverse: "ab5697901be9b235edf6bebb8a0f2002a913ca0e",
  dineflex: "074614bbb7efcc4552341f9ae74b3164e754f935",
  pabonaki: "5e45bf3d8adc39c0d6280c1499d2e9943acdb430",
  "one-mart": "60298b3b5cd48a1dda9dbdb944b0f40a78fdfb61",
  ecomshop: "339e445c8037cc9d0cad2c2b0123cbca819eaea5",
  [event]: "6a410dca0c51253fb5531542995fad538bd2a375",
  swiftpay: "c7fe293e5ec045ed9700b0131f639eb1c6a0692c",
  [hotel]: "d78df24cdaf8ed3a170a1534aa885f4cae02a362",
  [library]: "9bd838eb87dd0d4439541d7d8c217dbd56754fc9",
  [student]: "c06347ec9f9a1035db97a13e989232a3a8b6cdee",
};

const eventRoot = "Event-Management-Systems-main/";
const oneMartRoot = "onemart-express/";
const ecomRoot = "ecomshop-final/";
const mavenProjects = {
  footballverse: "pom.xml", dineflex: "pom.xml", pabonaki: "backend/pom.xml",
  "one-mart": oneMartRoot + "pom.xml", ecomshop: ecomRoot + "pom.xml",
  [event]: eventRoot + "pom.xml", swiftpay: "pom.xml", [hotel]: "pom.xml",
  [library]: "pom.xml", [student]: "pom.xml",
};
const evidence = new Map();

function addEvidence(technologyIds, projectId, path, description, kind = "blob") {
  for (const technologyId of technologyIds) {
    if (!evidence.has(technologyId)) evidence.set(technologyId, []);
    evidence.get(technologyId).push({
      projectId,
      description,
      sourcePath: kind + "/" + snapshots[projectId] + "/" + path,
    });
  }
}

for (const [projectId, pom] of Object.entries(mavenProjects)) {
  addEvidence(["java", "maven"], projectId, pom, "Java and Maven build manifest");
  if (projectId !== "swiftpay") addEvidence(["spring-boot"], projectId, pom, "Spring Boot application build");
  addEvidence(["git", "github"], projectId, "", "Public Git repository and revision", "tree");
}

addEvidence(["react", "typescript", "tailwind"], "footballverse", "frontend/package.json", "Frontend dependencies and build");
addEvidence(["python"], "footballverse", "datasets/tools/enrich_portraits_v4.py", "Offline portrait cache tooling");
addEvidence(["node"], "footballverse", "Dockerfile", "Node.js frontend build stage");
addEvidence(["responsive-design"], "footballverse", "", "Desktop and mobile interfaces verified in the Phase 3 capture", "tree");
addEvidence(["rest", "mongodb", "dsa", "oop", "system-design"], "footballverse", "src/main/java/com/footballverse", "Room controller, domain rules, catalog and room persistence", "tree");
addEvidence(["docker"], "footballverse", "Dockerfile", "Multi-stage frontend and Java image");
addEvidence(["docker"], "dineflex", "Dockerfile", "Java image with a health check");
addEvidence(["docker"], "pabonaki", "backend/Dockerfile", "Spring Boot container build");
addEvidence(["docker"], "one-mart", oneMartRoot + "Dockerfile", "Repository Docker configuration");
addEvidence(["docker"], "ecomshop", ecomRoot + "Dockerfile", "Repository Docker configuration");
addEvidence(["render"], "footballverse", "render.yaml", "Render Docker service blueprint");
addEvidence(["render"], "dineflex", "README.md", "Render demo setup");
addEvidence(["render"], "pabonaki", "render.yaml", "Render backend blueprint");
addEvidence(["render"], "one-mart", oneMartRoot + "Dockerfile", "Supplied Render demo and repository Docker build");
addEvidence(["render"], "ecomshop", ecomRoot + "README.md", "Render deployment notes and supplied demo");

addEvidence(["thymeleaf", "spring-security", "mongodb"], "dineflex", "pom.xml", "Template, security and MongoDB dependencies");
addEvidence(["javascript", "vanilla-js"], "dineflex", "src/main/resources/static/assets/tv-announcements.js", "Browser announcement scheduling");
addEvidence(["database-design", "dbms"], "dineflex", "src/main/java/com/dineflex/dineflex/service/Queues.java", "Tenant-scoped reads and daily serial counters");
addEvidence(["html", "css", "javascript", "vanilla-js"], "pabonaki", "backend/src/main/resources/static", "Storefront and admin browser assets", "tree");
addEvidence(["jwt", "spring-security", "mongodb"], "pabonaki", "backend/pom.xml", "JWT, Spring Security and MongoDB dependencies");
addEvidence(["rest", "system-design"], "pabonaki", "backend/src/main/java/com/pabonaki", "REST controllers, security and provider adapters", "tree");

addEvidence(["mysql", "spring-data-jpa", "spring-security", "thymeleaf"], "one-mart", oneMartRoot + "pom.xml", "Relational persistence, auth and template dependencies");
addEvidence(["mongodb"], "ecomshop", ecomRoot + "pom.xml", "MongoDB persistence dependency");
addEvidence(["javascript", "vanilla-js"], "ecomshop", ecomRoot + "src/main/resources/static/js/app.js", "Browser storefront logic");
addEvidence(["rest"], "ecomshop", ecomRoot + "src/main/java/com/example/ecomshop/controller", "Product and order controllers", "tree");
addEvidence(["mysql", "spring-data-jpa", "spring-security", "thymeleaf"], event, eventRoot + "pom.xml", "JPA, MySQL, security and server templates");
addEvidence(["bootstrap"], event, eventRoot + "README.md", "Bootstrap in the audited template stack");
addEvidence(["sql", "database-design", "dbms"], event, eventRoot + "src/main/resources/db/schema.sql", "Relational booking schema");
addEvidence(["javafx"], "swiftpay", "pom.xml", "JavaFX Controls and FXML dependencies");
addEvidence(["jdbc", "mysql", "mvc", "oop"], "swiftpay", "src/main/java/com/swiftpay", "JDBC services and JavaFX controllers", "tree");
addEvidence(["sql", "database-design", "dbms"], "swiftpay", "schema.sql", "Wallet simulation schema");

for (const projectId of [hotel, library, student]) {
  addEvidence(["mysql", "spring-data-jpa", "thymeleaf"], projectId, "pom.xml", "MySQL connector, JPA and server-rendered templates");
}

export const technologies = Object.entries(catalog).flatMap(([categoryId, rows]) =>
  rows.map(([id, name, purpose, shortName]) => ({
    id, name, purpose, shortName, categoryId,
    classification: evidence.has(id) ? "Applied in Projects" : "Foundational Knowledge",
    evidence: evidence.get(id) ?? [],
  })));

export const connections = [
  { projectId: "pabonaki", technologyIds: ["java", "spring-boot", "rest", "mongodb", "docker", "render"] },
  { projectId: "footballverse", technologyIds: ["typescript", "react", "tailwind"] },
  { projectId: "dineflex", technologyIds: ["thymeleaf", "spring-security", "mongodb", "docker", "render"] },
  { projectId: event, technologyIds: ["spring-security", "spring-data-jpa", "mysql", "sql", "database-design", "dbms"] },
  { projectId: "swiftpay", technologyIds: ["oop", "javafx", "mvc", "jdbc", "mysql", "sql"] },
  { projectId: "pabonaki", technologyIds: ["html", "css", "vanilla-js", "jwt", "rest"] },
];

export const engineeringHighlights = [
  ["Object-Oriented Programming", "SwiftPay separates transaction models, JDBC services and JavaFX controllers by responsibility.", "swiftpay"],
  ["API Design", "FootballVerse uses room actions for changes and authenticated snapshots for reading shared state.", "footballverse"],
  ["Authentication and Authorization", "PaboNaki uses signed identities and role checks for customer and admin routes.", "pabonaki"],
  ["Database Design", "DineFlex scopes records by restaurant and assigns daily serials through a shared counter.", "dineflex"],
  ["Responsive Interfaces", "FootballVerse exposes the same room-entry actions in its desktop and mobile layouts.", "footballverse"],
  ["Application Architecture", "PaboNaki separates storefront, REST controllers, persistence and provider-specific integrations.", "pabonaki"],
  ["Version Control", "FootballVerse’s public Git history records changes to its frontend, Java service and deployment configuration.", "footballverse"],
  ["Deployment Workflows", "FootballVerse’s Docker build packages the frontend and Java service for its Render deployment.", "footballverse"],
];


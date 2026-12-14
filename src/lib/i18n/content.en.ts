/*
 * English content. Every claim mirrors the Spanish version and was checked
 * against each repository's code and README.
 */

import type {
  ExperienceItem,
  OtherProject,
  Project,
  SkillArea,
  SiteContent,
} from "./types";

/* ───────────── Featured projects (with detail page) ───────────── */

const projects: Project[] = [
  {
    slug: "rutaudea",
    name: "RutaUdeA",
    short: "RutaUdeA",
    tagline:
      "Android app for preparing for the Universidad de Antioquia admission exam: mock tests, practice, progress and a question bank that works offline.",
    kind: "Academic · Integrative Project 2 (UdeA)",
    mode: "team",
    modeNote:
      "Several authors in the history; more than two thirds of the commits are mine (44 of 64)",
    platform: "Android",
    year: "2026",
    status: "Applicant MVP complete",
    problem:
      "Anyone preparing for the admission exam needs to practice logical reasoning and critical reading with questions similar to the real ones, know which topics they struggle with, and be able to do it offline too. RutaUdeA brings all of that together in a mobile app with its own progress analytics.",
    solution: [
      "Native Kotlin app with Jetpack Compose and MVVM architecture, with separate UI, domain and data layers.",
      "A bank of 400 questions (200 logical reasoning and 200 critical reading, with images and contexts) bundled in the app and loaded into Room; the app works offline.",
      "A full 80-question mock test (40 and 40), a short 20-question test, practice filtered by area, subtopic and difficulty, and an educational content module per component.",
      "Progress dashboard with trends, accuracy by subtopic, recommendations and history, plus a daily activity streak.",
      "Firebase for authentication (email and Google Sign-In) and Firestore to store results, with a local-first strategy: data is saved on the device first and synced later, with retries.",
      "Background bank synchronization with WorkManager: it compares a manifest's version and hash, validates the downloaded batch and replaces Room atomically.",
    ],
    contribution: [
      "This is the team repository and most of the commits are mine. They include the daily streak, the Home redesign, the satisfaction survey, manual registration with Google Sign-In and onboarding, the inconsistent-question report and the short “Pruébate” test.",
      "The rest of the code is my teammates' work; I present it here as a team project.",
    ],
    decisions: [
      "Local-first and offline-first: question queries always go against Room; Firebase is used for accounts, results and synchronization.",
      "If the downloaded bank batch is invalid, the app keeps the previous version; without a manifest, it uses the bundled bank without showing errors.",
      "Versioned bank seed: when the JSONL changes, existing installations re-seed themselves.",
      "Short tests are stored in their own collections and tables, so their metrics are not mixed with those of the full mock tests.",
      "Business rules (question selection, difficulty stratification, analytics and profile validation) live in the domain as pure, testable logic.",
    ],
    stack: [
      "Kotlin",
      "Jetpack Compose",
      "MVVM",
      "Room",
      "Firebase Auth",
      "Firestore",
      "WorkManager",
      "Coil",
      "Material 3",
    ],
    evidence: [
      "Unit tests for mappers, bank loading, domain services and screens.",
      "Architecture, use case, data model, navigation, deployment and sequence diagrams in the docs folder.",
      "Versioned Firestore rules and indexes in the repository and an up-to-date project status document.",
    ],
    improvements: [
      "There is no CI pipeline in the repository: tests and builds are run by hand.",
      "There is no installable version or linked public demo.",
    ],
    repo: "https://github.com/maikol0629/rutaUdea",
    screenshots: [
      {
        src: "/projects/rutaudea-home.webp",
        alt: "RutaUdeA home screen: greeting, 1-day study streak, full 80-question mock test card, links to Pruébate and Practice.",
        caption: "Home: streak, full mock test, Pruébate and modules.",
        width: 600,
        height: 1289,
      },
      {
        src: "/projects/rutaudea-login.webp",
        alt: "RutaUdeA sign-in screen with a Google button, email and password fields and an option to create an account.",
        caption: "Sign in with Google or email.",
        width: 600,
        height: 1262,
      },
    ],
    image: {
      src: "/projects/rutaudea-arquitectura.webp",
      alt: "RutaUdeA layered architecture diagram: Compose UI, ViewModel, domain, repository and data sources Room, Firestore and Firebase Auth.",
      caption: "Layered architecture of the app (docs/diagrams in the repository).",
      width: 1100,
      height: 1479,
    },
  },
  {
    slug: "parlache-del-dia",
    name: "Parlache del día",
    short: "Parlache",
    tagline:
      "Daily web game of Colombian words, built on serverless AWS and defined with Terraform.",
    kind: "Academic · Cloud Computing final project (UdeA)",
    mode: "individual",
    year: "2026",
    status: "Deployed on AWS · live demo",
    problem:
      "The course required designing, deploying and operating a complete application in the cloud. I chose a daily five-letter word game based on Colombian speech (parlache is the slang of Medellín): a small problem, but with real requirements. Every player must see the same word each day, there must be rankings and streaks without asking for accounts, and the answer must not be readable from the browser.",
    solution: [
      "Static frontend in HTML, CSS and JavaScript with no build step, served from a private S3 bucket behind CloudFront. The API lives on the same domain under /api.",
      "API Gateway (HTTP API) with per-route rate limits and five Lambda functions in Python 3.12: word of the day, guess, ranking, daily selector and word importer.",
      "Five on-demand DynamoDB tables, with transactions and TTL. An EventBridge Scheduler picks the word at 00:00 Colombia time and sends failures to an SQS queue.",
      "All infrastructure is described in Terraform, with one IAM role per function, and an observability module with alarms, a dashboard and email alerts.",
    ],
    contribution: [
      "This is an individual project: the architecture design, backend, frontend, infrastructure as code, tests and technical documentation are mine.",
    ],
    decisions: [
      "The word of the day exists only in the backend until the game ends; the browser paints the colors from what the server responds.",
      "Anonymous players with a generated alias, with no accounts or personal data.",
      "Lambda functions that use only the standard library and boto3, with no third-party dependencies.",
      "Strict Content Security Policy (CSP) and a frontend with no third-party libraries.",
      "High-contrast mode and support for physical keyboards, on-screen keyboards and screen readers.",
    ],
    stack: [
      "Python 3.12",
      "AWS Lambda",
      "API Gateway",
      "DynamoDB",
      "EventBridge Scheduler",
      "S3 + CloudFront",
      "Terraform",
      "CloudWatch",
      "pytest + moto",
      "k6",
    ],
    evidence: [
      "Automated backend tests (including the DynamoDB store mocked with moto) and frontend logic tests.",
      "k6 load script (ramping from 20 to 50 virtual users) included in the repository.",
      "Technical document with design decisions, architecture diagram and cost estimates.",
      "Five CloudWatch alarms, a dashboard and email alerts defined in Terraform.",
    ],
    improvements: [
      "Deployment is done with manual scripts and Terraform; a CI/CD pipeline that runs tests and applies changes is missing.",
      "The initial bank has 216 words (about seven months of daily play); the importer makes it possible to expand it.",
    ],
    repo: "https://github.com/SamuelPuerta/parlache-del-dia",
    demo: {
      href: "https://d3n55jo239aice.cloudfront.net/",
      label: "Play",
    },
    screenshots: [
      {
        src: "/projects/parlache-juego.webp",
        alt: "Parlache del día on mobile: a six-guess, five-letter board over a green mountain landscape and an on-screen keyboard with the Ñ.",
        caption: "The game on mobile: six-guess board and on-screen keyboard.",
        width: 646,
        height: 1070,
      },
      {
        src: "/projects/parlache-bienvenida.webp",
        alt: "Parlache del día welcome window with the rules: examples of a letter in place, in another place and absent, and notes about accents and the Ñ and the new word every midnight.",
        caption: "Welcome instructions: how the colors and rules work.",
        width: 646,
        height: 1070,
      },
    ],
    docs: [
      {
        href: "https://github.com/SamuelPuerta/parlache-del-dia/blob/main/docs/DOCUMENTO_TECNICO.md",
        label: "Technical document",
      },
    ],
    image: {
      src: "/projects/parlache-arquitectura.webp",
      alt: "Parlache del día architecture diagram on AWS: CloudFront, S3, API Gateway, Lambda functions, DynamoDB, EventBridge Scheduler and CloudWatch.",
      caption: "Actual project architecture (docs/ in the repository).",
      width: 1800,
      height: 1108,
    },
  },
  {
    slug: "citasalud",
    name: "CITASalud — Scheduling",
    short: "CITASalud",
    tagline:
      "Medical appointment scheduling microservice with hexagonal architecture, JWT authentication and a quality pipeline.",
    kind: "Academic · CodeFactory (UdeA)",
    mode: "team",
    modeNote: "Several contributors in the repository history",
    year: "2025–2026",
    status: "Completed as an academic project",
    problem:
      "A medical scheduling service must let members book appointments over availability slots without overlaps. The project covers user registration and authentication, slot management, and booking, rescheduling and canceling appointments.",
    solution: [
      "Spring Boot 3 service (Java 17) organized with ports and adapters: domain and use cases separated from the web and persistence.",
      "REST API with JWT authentication and user roles, documented with OpenAPI/Swagger.",
      "PostgreSQL with versioned Flyway migrations; local environment with Docker Compose and Kubernetes manifests in the repository.",
      "GitHub Actions pipeline: tests with JaCoCo coverage, SonarCloud analysis, and JAR and Docker image builds.",
    ],
    contribution: [
      "According to the commit history, I contributed the project base and the data schema with Flyway, containerization with Docker, the GitHub Actions pipeline with SonarCloud, unit tests, and deployment on Render with a Supabase database.",
      "The rest of the code is the team's work; I present it here as a team project.",
    ],
    decisions: [
      "Domain separated from infrastructure through inbound and outbound ports, which makes it possible to test services without a database or HTTP.",
      "The schema is managed by Flyway migrations, and Hibernate only validates it, it does not generate it.",
      "Quality analysis (SonarCloud) and dependency updates integrated into the repository workflow.",
    ],
    stack: [
      "Java 17",
      "Spring Boot",
      "Spring Security + JWT",
      "Spring Data JPA",
      "PostgreSQL",
      "Flyway",
      "OpenAPI",
      "JUnit 5 + Mockito",
      "JaCoCo",
      "Docker",
      "GitHub Actions",
      "SonarCloud",
    ],
    evidence: [
      "Fourteen test classes: services, controllers and mappers.",
      "Public CI/CD workflow in the repository.",
      "Database schema versioned in the migrations.",
    ],
    improvements: [
      "The implemented scope is scheduling, authentication and availability; notifications and asynchronous messaging were left out of this version.",
      "The repository README describes more integrations than the code implements; it needs to be aligned with the actual state.",
    ],
    repo: "https://github.com/SamuelPuerta/CITASalud-Agendamiento",
  },
  {
    slug: "cronos",
    name: "Cronos",
    short: "Cronos",
    tagline:
      "Serverless digital time capsule: the message is delivered only if the owner stops checking in.",
    kind: "Academic · Cloud Computing lab (UdeA)",
    mode: "individual",
    year: "2026",
    status: "Demo deployed; no real email delivery",
    demoNote:
      "In the deployed demo, Amazon SES is still in sandbox mode: delivery emails do not reach recipients. The rest of the flow works.",
    problem:
      "I wanted to solve a case where the system must act because of absence, not because of a user action: a message that reaches its recipient only if the owner stops confirming activity within an interval (the dead man's switch pattern).",
    solution: [
      "REST API with seven endpoints on API Gateway to create, list, search, query, update and delete capsules, and to register check-ins.",
      "Eight Lambda functions in Python: seven for the API and one automation function that runs every 15 minutes with EventBridge.",
      "That function queries DynamoDB through a secondary index by status and review date, marks overdue capsules as delivered and sends the email to the recipient with Amazon SES.",
      "Static frontend hosted on S3 and full deployment with Serverless Framework.",
    ],
    contribution: [
      "Individual project: table and index design, handlers, validations, scheduled automation, frontend, tests and technical documentation.",
    ],
    decisions: [
      "The scheduled review queries a secondary index by status and date instead of scanning the whole table.",
      "Input validation separated into its own module and consistent HTTP responses.",
      "If no SES sender is configured, the function logs the notification instead of failing, which makes local testing easier.",
    ],
    stack: [
      "Python",
      "AWS Lambda",
      "API Gateway",
      "DynamoDB",
      "EventBridge",
      "Amazon SES",
      "S3",
      "Serverless Framework",
      "pytest + moto",
    ],
    evidence: [
      "Tests for validation and handlers with a mocked DynamoDB (moto).",
      "Postman collection and technical document in the repository.",
      "Frontend demo published on S3.",
    ],
    improvements: [
      "The API does not authenticate users or verify who owns each capsule. Adding an authorizer (for example Cognito) is the natural next step.",
      "Amazon SES is still in sandbox mode in the demo: to send to real recipients you must request sandbox access and verify the domain or sender.",
      "There is a single region and a single table; disaster recovery was not considered.",
    ],
    repo: "https://github.com/SamuelPuerta/cronos",
    demo: {
      href: "https://cronos-frontend.s3.us-east-1.amazonaws.com/index.html",
      label: "View demo",
    },
    docs: [
      {
        href: "https://github.com/SamuelPuerta/cronos/blob/main/docs/technical_document.md",
        label: "Technical document",
      },
    ],
  },
  {
    slug: "deteccion-fraude",
    name: "Financial fraud detection",
    short: "Financial fraud",
    tagline:
      "End-to-end notebook analysis of fraud detection with machine learning: six models, imbalance controls, dimensionality reduction and a temporal protocol.",
    kind: "Academic · Models and Simulation II final project (UdeA)",
    mode: "team",
    modeNote: "Team of three; ten of the 34 commits are mine",
    year: "2026",
    status: "Completed; report and video delivered",
    problem:
      "Predicting whether a transaction is fraudulent is a problem with highly imbalanced classes: in the dataset only 126 of 10,000 transactions (≈ 1.26%) are fraud. With that imbalance, accuracy is useless, and the challenge is to rigorously assess how well fraud is detected and how much the estimate can be trusted.",
    solution: [
      "Seven notebooks ordered according to the course guide: problem description and characterization, state of the art (5 papers), models, controls and paradigms, dimensionality reduction, temporal protocol, and discussion with the final model.",
      "Six supervised models (logistic regression, KNN, balanced Random Forest, gradient boosting, neural network and SVM), compared with one-class models (Isolation Forest, LOF, One-Class SVM and Mahalanobis).",
      "Per-user behavioral features computed only from previous transactions, to avoid leaking future information.",
      "Repeated stratified cross-validation and nested validation, with PR-AUC as the main metric and precision and recall when reviewing the top 1% and 2% of highest-scoring transactions.",
      "Imbalance controls (weighting, per-tree undersampling and SMOTENC), dimensionality reduction with PCA and UMAP, permutation tests and monthly backtesting.",
    ],
    contribution: [
      "A team project of three. According to the history, the initial repository and dataset structure, the controls and paradigms notebook, the dimensionality reduction draft, the temporal protocol with history probabilities and the cleanup of notebook texts are under my name.",
      "The rest of the analysis is my teammates' work; I present it here as team work.",
    ],
    decisions: [
      "PR-AUC as the main metric instead of accuracy or ROC-AUC, because of the imbalance.",
      "Preprocessing inside each validation split, to avoid information leakage.",
      "Confidence intervals with the Nadeau–Bengio correction and nested validation, to avoid overestimating performance.",
      "Documenting the performance ceiling instead of forcing a result: the analysis explains how the label structure limits what any model can achieve with this data.",
    ],
    stack: [
      "Python",
      "pandas",
      "scikit-learn",
      "imbalanced-learn",
      "UMAP",
      "statsmodels",
      "Jupyter",
    ],
    evidence: [
      "Seven runnable notebooks with saved results and exact dependency versions in requirements.txt.",
      "Final report using the IEEE Transactions template and figures generated by the notebooks themselves.",
      "10-minute presentation video.",
    ],
    improvements: [
      "The data is synthetic and there are only 126 fraud cases: confidence intervals are wide and the results cannot be extrapolated to a real system.",
      "It is an analysis, not a product: there is no API or service. Deploying the best model as a microservice would be the next step.",
    ],
    repo: "https://github.com/SamuelPuerta/FinancialTransactions-FraudDetection-Model",
    docs: [
      {
        href: "https://github.com/SamuelPuerta/FinancialTransactions-FraudDetection-Model/blob/main/Informe%20Final.pdf",
        label: "Final report",
      },
      { href: "https://youtu.be/Fqi97Smmof4", label: "Video" },
    ],
    image: {
      src: "/projects/fraude-permutacion.webp",
      alt: "Two histograms of label permutation tests: in the first, the actual PR-AUC value is far above the permuted distribution; in the second, it falls within it.",
      caption:
        "Label permutation tests (figure generated by the project notebooks).",
      width: 1800,
      height: 566,
    },
  },
  {
    slug: "programacion-lineal",
    name: "Linear programming step by step",
    short: "Linear programming",
    tagline:
      "Web application that solves linear programming problems with Big M and the revised simplex method, and shows every iteration with a graphical method and sensitivity analysis.",
    kind: "Academic · Optimization final project (UdeA)",
    mode: "team",
    modeNote: "Team of three; 19 of the 43 commits are mine",
    year: "2026",
    status: "Deployed on Streamlit Cloud",
    problem:
      "The simplex method is hard to learn on paper because the final result does not show how it was reached. The project called for a tool that, in addition to solving, would teach: which variable enters, which leaves, why, and what changes in each iteration.",
    solution: [
      "Custom optimization engine in Python with two methods: Big M with a tableau and the revised simplex with the B⁻¹ matrix. Libraries such as SciPy are used only in tests, to compare results.",
      "All calculations use exact fractions and M is treated as a symbol, so the app shows 2/5 instead of 0.4000001.",
      "Problem input as text or in a table, with validation (up to 15 variables and 15 constraints, with ≤, ≥ or =).",
      "Step by step with the rationale for each decision, graphical method for two variables, sensitivity analysis (shadow prices, reduced costs and ranges), and clear messages for infeasible, unbounded, multiple-optimum or degenerate problems.",
      "A “Test yourself” mode for practice, comparison between the two methods, and export of the step-by-step solution to PDF.",
    ],
    contribution: [
      "According to the history, the problem model and its validation, the Big M method, sensitivity analysis, the graphical method, PDF export, the Streamlit interface, the test suite, the engine review (fix for multiple optima), deployment and the demo video are under my name.",
      "The rest of the work is the team's.",
    ],
    decisions: [
      "Exact fractions and symbolic M instead of decimals, so every step can be verified by hand.",
      "Both methods share the rules for choosing the entering and leaving variable, and a test checks that they traverse the same bases.",
      "Colors for both themes defined as variables, with a minimum contrast of 7:1 in highlighted cells and labels (↓ enters, ← leaves) so as not to rely on color alone.",
      "Results kept in memory: browsing the iterations does not solve the problem again.",
    ],
    stack: ["Python", "Streamlit", "Plotly", "pandas", "fpdf2", "SciPy and pytest (tests)"],
    evidence: [
      "75 automated tests: the seven problems from the assignment, hundreds of random problems compared with SciPy, sensitivity analysis and special cases.",
      "PDF user manual with screenshots and a demo video.",
      "Application deployed and open to the public.",
    ],
    improvements: [
      "The limit is 15 variables and 15 constraints; with exact arithmetic, large problems would be slow.",
      "There is no CI pipeline in the repository: tests are run by hand.",
    ],
    repo: "https://github.com/SamuelPuerta/Programacion-Lineal-Optimizacion",
    demo: {
      href: "https://programacion-lineal-optimizacion.streamlit.app/",
      label: "Open the app",
    },
    docs: [
      {
        href: "https://github.com/SamuelPuerta/Programacion-Lineal-Optimizacion/blob/main/manual/manual_usuario.pdf",
        label: "User manual",
      },
      {
        href: "https://drive.google.com/file/d/1OJ7qF6qyzqNoe1jCl3MMPTsf7V7-yneK/view?usp=sharing",
        label: "Demo video",
      },
    ],
  },
  {
    slug: "triageflow",
    name: "TriageFlow ML-Engine",
    short: "TriageFlow",
    tagline:
      "A classification model served as a microservice in a Docker container, with input validation and aggregated metrics.",
    kind: "Academic · Cloud Computing lab 4 (UdeA)",
    mode: "individual",
    year: "2026",
    status: "Completed as a lab",
    problem:
      "The lab called for taking a machine learning model into a reproducible container. I framed it as an emergency room case: assigning a triage level (critical, urgent or stable) from vital signs and exposing saturation indicators.",
    solution: [
      "A scikit-learn RandomForest is trained with an offline script and saved as an artifact; the service loads it once at startup.",
      "FastAPI API with three routes: service status, patient intake with inference, and a summary of emergency department indicators.",
      "Strict validation of each vital sign range with Pydantic and clear responses when the model is unavailable.",
      "Multi-stage Docker image, with a non-privileged user and healthcheck.",
    ],
    contribution: [
      "Individual project: training, API, container, tests and lab documentation.",
    ],
    decisions: [
      "Separate training from serving: the container only serves the already serialized model.",
      "Define the variable order as an explicit contract between training and the API.",
      "Limit the in-memory event buffer size so the service does not grow without bound.",
    ],
    stack: ["Python", "FastAPI", "Pydantic", "scikit-learn", "Docker multi-stage", "pytest"],
    evidence: [
      "Endpoint tests with the FastAPI test client.",
      "OpenAPI documentation generated by the service itself and screenshots of the image build and publish flow in the docs folder.",
    ],
    improvements: [
      "The training data is simulated and the labels come from simplified clinical rules with noise: it demonstrates model deployment, not clinical validity.",
      "Indicators are stored in memory and lost on restart; in a real case they would go to a database.",
    ],
    repo: "https://github.com/SamuelPuerta/triageflow-ml-service",
  },
  {
    slug: "kryptoloto",
    name: "KryptoLoto",
    short: "KryptoLoto",
    tagline:
      "Lottery DApp on Ethereum (Sepolia): NFT tickets, payments in a custom token and a draw executed by the administrator.",
    kind: "Academic · Blockchain course final project (UdeA)",
    mode: "team",
    modeNote: "Two authors in the history; most of the commits are mine",
    year: "2026",
    status: "Runs on the Sepolia testnet",
    problem:
      "The course project called for a complete smart contract use case. We built a lottery where tokens are bought with test ETH, used to purchase tickets, and a draw awards the accumulated prize to the holder of the winning ticket.",
    solution: [
      "Three Solidity contracts with OpenZeppelin: an ERC-20 token, an ERC-721 for tickets and the lottery contract.",
      "The lottery contract uses Ownable, ReentrancyGuard and Pausable; the draw cannot be executed twice.",
      "Frontend with Vite and ethers.js that connects to MetaMask on Sepolia.",
      "Functional improvements documented in the repository, such as pausing and resuming sales.",
    ],
    contribution: [
      "Team project. According to the repository history, most of the commits are mine (contracts, functional improvements, frontend and documentation) and a teammate contributed the rest.",
    ],
    decisions: [
      "Pause only ticket purchases, so the administrator can close the round even with sales stopped.",
      "One NFT per ticket, so the prize follows the ticket's current holder, not the original buyer.",
      "Use of OpenZeppelin's standard implementations instead of custom contracts for the ERC-20 and ERC-721 standards.",
    ],
    stack: ["Solidity", "OpenZeppelin 5", "Ethereum Sepolia", "Vite", "ethers.js", "MetaMask"],
    evidence: [
      "Code for the three contracts and an improvements document with the reasoning behind each decision.",
      "Screenshots of deployment and interaction with the contracts in the documentation folder.",
    ],
    improvements: [
      "The draw uses block values as a source of randomness, which is not secure; the code itself marks it as academic only. A real version would use an oracle such as Chainlink VRF.",
      "There is no automated test suite for the contracts; verification was manual.",
    ],
    repo: "https://github.com/SamuelPuerta/KryptoLoto-Blockchain",
  },
];

/* ───────────── Other projects (no detail page) ───────────── */

const otherProjects: OtherProject[] = [
  {
    name: "Minesweeper on AWS",
    line: "Minesweeper game published as a static site in an Amazon S3 bucket. There is no repository: the code lives directly in the bucket.",
    href: "https://buscaminas-samuel-puerta-lab2.s3.us-east-2.amazonaws.com/Buscaminas/index.html",
    demo: true,
    area: "Cloud Computing · Lab 2",
    mode: "individual",
  },
  {
    name: "AI models for Saber Pro",
    line: "Predicting performance on the Saber Pro tests: data cleaning, feature engineering, hyperparameter optimization with Optuna and pseudo-labeling.",
    href: "https://github.com/SamuelPuerta/ModelosIASaberProColombia",
    area: "Data and ML",
    mode: "individual",
  },
  {
    name: "Transcription Service",
    line: "FastAPI service with Azure Service Bus queue consumers and MongoDB persistence. My part was setting up SonarCloud analysis and fixing the quality issues it reported.",
    href: "https://github.com/SamuelPuerta/Transcription-service",
    area: "Backend · Quality",
    mode: "team",
  },
  {
    name: "E2E tests with Screenplay (Paycore)",
    line: "Automation suite with Serenity BDD, Cucumber and the Screenplay pattern on a payments platform. There is a second suite on a banking simulator, built with teammates.",
    href: "https://github.com/SamuelPuerta/PaycoreScreenPlay",
    area: "Quality and automation",
    mode: "individual",
  },
  {
    name: "Concurrent web server in C",
    line: "Socket server that experimentally compares FIFO and SFF scheduling policies on latency and throughput.",
    href: "https://github.com/SamuelPuerta/concurrency-webserver",
    area: "Operating systems",
    mode: "individual",
  },
  {
    name: "Synchronization mechanisms",
    line: "Thread-safe queue, producer-consumer and dining philosophers, implemented in C and Go.",
    href: "https://github.com/SamuelPuerta/Synchronization-Mechanisms-SO",
    area: "Operating systems",
    mode: "individual",
  },
  {
    name: "System monitor in Bash",
    line: "Scripts that record metrics in the background, generate reports and issue alerts when thresholds are exceeded.",
    href: "https://github.com/SamuelPuerta/System-Operative-Monitor-Bash",
    area: "Operating systems · Linux",
    mode: "individual",
  },
];

/* ───────────── Experience ───────────── */

const experience: ExperienceItem[] = [
  {
    role: "Programming Assistant",
    org: "SIU (Sede de Investigación Universitaria) — Universidad de Antioquia",
    period: "Jul 2025 — present",
    detail:
      "I support software development in the Sede de Investigación Universitaria team.",
  },
  {
    role: "IT technician (freelance)",
    org: "Self-employed",
    period: "2020 — 2024",
  },
];

const appliedProject = {
  title: "Medical appointment scheduling module and WhatsApp assistant",
  org: "CENTIR del Sur (IPS)",
  period: "2026-1 semester · six months",
  tags: ["In production", "Paid"],
  nature:
    "A six-month academic project with a real, paid client, where I was part of the development team. It is a separate project from CITASalud.",
  summary:
    "It was part of the IPS's technology renewal. The problem was identified in meetings with the client.",
  points: [
    "As a member of the development team, I built the backend of the scheduling module and a panel for staff to manage appointments internally.",
    "With n8n I built a WhatsApp virtual assistant flow to relieve pressure on that channel, with a state machine for the conversation and sessions in Redis.",
    "The module was integrated with the IPS's electronic billing, medical records and admissions modules.",
    "The product was taken to production, deployed on the IPS's own onsite servers.",
  ],
  stack: [
    "n8n",
    "WhatsApp",
    "Redis",
    "Backend",
    "Admin panel",
    "Onsite deployment",
  ],
  note: "The code lives in a private GitHub organization, so there is no public repository.",
};

/* ───────────── Education ───────────── */

const education: ExperienceItem[] = [
  {
    role: "Systems Engineering",
    org: "Universidad de Antioquia",
    period: "2022 — final stage",
    detail:
      "Coursework in operating systems, networks and communications, software quality, cloud computing, optimization, blockchain and machine learning.",
  },
  {
    role: "Information Systems Technician",
    org: "SENA",
    period: "2020 — 2021",
  },
  {
    role: "Technical High School Diploma in Systems",
    org: "I.E. Nueva Generación",
    period: "2016 — 2021",
  },
];

/* ───────────── Skills by area, with evidence ───────────── */

const skillAreas: SkillArea[] = [
  {
    area: "Software development",
    description: "Languages I have used to build complete projects.",
    skills: [
      { name: "Java", usedIn: ["CITASalud", "Screenplay tests"] },
      { name: "Kotlin and Jetpack Compose", usedIn: ["RutaUdeA"] },
      { name: "Python", usedIn: ["Parlache", "Cronos", "TriageFlow", "Linear programming", "Financial fraud"] },
      { name: "C", usedIn: ["Concurrent web server", "Synchronization"], note: "academic" },
      { name: "Go", usedIn: ["Synchronization"], note: "academic, introductory level" },
      { name: "Bash", usedIn: ["System monitor"] },
    ],
  },
  {
    area: "Backend and APIs",
    description: "Services, API contracts, authentication and code organization.",
    skills: [
      { name: "Spring Boot", usedIn: ["CITASalud"] },
      { name: "FastAPI", usedIn: ["TriageFlow", "Transcription Service"] },
      { name: "REST and OpenAPI", usedIn: ["CITASalud", "TriageFlow", "Cronos"] },
      { name: "JWT and roles", usedIn: ["CITASalud"] },
      { name: "Firebase Auth and MVVM architecture", usedIn: ["RutaUdeA"] },
      { name: "Hexagonal architecture", usedIn: ["CITASalud"] },
    ],
  },
  {
    area: "Databases",
    description: "Modeling and persistence in relational and NoSQL engines.",
    skills: [
      { name: "PostgreSQL and Flyway", usedIn: ["CITASalud"] },
      { name: "DynamoDB", usedIn: ["Parlache", "Cronos"] },
      { name: "MongoDB", usedIn: ["Transcription Service"], note: "partial use" },
      { name: "Room (SQLite) and Firestore", usedIn: ["RutaUdeA"] },
      { name: "Redis", usedIn: ["WhatsApp assistant (CENTIR)"] },
    ],
  },
  {
    area: "Automation and integration",
    description: "Connecting services and automating repetitive processes.",
    skills: [
      { name: "n8n and WhatsApp", usedIn: ["WhatsApp assistant (CENTIR)"] },
      { name: "EventBridge and SES", usedIn: ["Cronos", "Parlache"] },
      { name: "Message queues (Azure Service Bus)", usedIn: ["Transcription Service"], note: "partial use" },
      { name: "GitHub Actions", usedIn: ["CITASalud", "Transcription Service"] },
    ],
  },
  {
    area: "Data and machine learning",
    description: "Data preparation, supervised models and their deployment.",
    skills: [
      { name: "pandas and scikit-learn", usedIn: ["Financial fraud", "Saber Pro", "TriageFlow"] },
      { name: "XGBoost and Optuna", usedIn: ["Saber Pro"] },
      { name: "Validation for imbalanced classes", usedIn: ["Financial fraud"] },
      { name: "Model as a service", usedIn: ["TriageFlow"] },
      { name: "Optimization: Big M and revised simplex", usedIn: ["Linear programming"] },
    ],
  },
  {
    area: "Infrastructure and quality",
    description: "Deployment, containers, infrastructure as code and testing.",
    skills: [
      { name: "AWS serverless", usedIn: ["Parlache", "Cronos"] },
      { name: "Terraform", usedIn: ["Parlache"] },
      { name: "Docker", usedIn: ["CITASalud", "TriageFlow"] },
      { name: "JUnit, Mockito and pytest", usedIn: ["CITASalud", "Cronos", "Parlache"] },
      { name: "Serenity BDD and Cucumber", usedIn: ["Screenplay tests"] },
      { name: "SonarCloud", usedIn: ["CITASalud", "Transcription Service"] },
      { name: "Load testing with k6", usedIn: ["Parlache"] },
    ],
  },
];

export const contentEn: SiteContent = {
  projects,
  otherProjects,
  experience,
  appliedProject,
  education,
  skillAreas,
};

import rapidMind8 from '../assets/previews/rapidmind-8.webp';
import rapidMind10 from '../assets/previews/rapidmind-10.webp';
import rapidMind11 from '../assets/previews/rapidmind-11.webp';
import rapidMind12 from '../assets/previews/rapidmind-12.webp';
import rapidMind13 from '../assets/previews/rapidmind-13.webp';
import nomCherryCatalog from '../assets/previews/nomcherry-catalog-1440.png';
import nomCherryReports from '../assets/previews/nomcherry-reports-1440.png';
import nomCherryLogin from '../assets/previews/nomcherry-login-1440.png';
import betterLifeDashboard from '../assets/previews/better-life-dashboard.webp';
import betterLifeJournal from '../assets/previews/better-life-journal.webp';
import betterLifeMealLog from '../assets/previews/better-life-meal-log.webp';
import betterLifeRecipes from '../assets/previews/better-life-recipes.webp';
import betterLifeInsights from '../assets/previews/better-life-insights.webp';
import betterLifeAssistant from '../assets/previews/better-life-assistant.webp';
import betterLifeProfile from '../assets/previews/better-life-profile.webp';
import camHubDashboard from '../assets/previews/camhub-dashboard.webp';
import camHubLive from '../assets/previews/camhub-live.webp';
import camHubPlayback from '../assets/previews/camhub-playback.webp';
import camHubEvents from '../assets/previews/camhub-events.webp';
import cifarSamples from '../assets/previews/cifar10-rgb-samples.png';
import irisDecisionTree from '../assets/previews/iris-decision-tree.png';
import { Project, ProjectFilter } from '../types';

export const PROJECTS: Project[] = [
  {
    id: 'better-life',
    name: 'Better Life',
    featured: true,
    category: 'Full-stack mobile app',
    filter: 'mobile',
    context: 'Independent project · In development',
    stage: 'In Development',
    accent: '#1E3A2F',
    summary: 'A health and nutrition app that estimates daily calorie needs — React Native on the front, an Express + TypeScript API and PostgreSQL behind it.',
    overview: [
      'Better Life is a mobile application focused on health, nutrition, and calorie management. The idea is an app ecosystem that helps people understand their energy needs and keep track of nutrition-related information.',
      'The project goes beyond screens: it covers how data moves between the mobile app and the backend, how user information is managed, and how the calculations behind each feature are implemented.',
    ],
    problem: "Knowing how much energy your body needs each day isn't obvious. People need a simple way to estimate calorie needs from their own data and keep nutrition information in one place.",
    goal: 'Build a mobile app, backed by its own API and database, that turns user input into a calorie-needs estimate and manages nutrition-related data.',
    architecture: [
      { label: 'Mobile app', detail: 'React Native · Expo', description: 'A journal entry carries a meal ID, a local calendar date and the time it was edited. The ID lets a retry refer to the same meal.' },
      { label: 'REST API', detail: 'Express · TypeScript', description: 'POST /api/meals validates the entry and takes its owner from the authenticated session. GET /api/meals can filter the journal by dateKey.' },
      { label: 'Database', detail: 'PostgreSQL · Drizzle ORM', description: 'Drizzle inserts the meal or updates a matching row for the same user only when the incoming edit is newer.' },
    ],
    study: {
      tour: '/tours/better-life.mp4',
      challenge: 'A phone can resend a meal after a connection drops. If an earlier edit arrives last, it could overwrite the portion the user just corrected.',
      solution: 'The API checks the signed-in user and the meal ID. A conditional PostgreSQL upsert compares edit timestamps before replacing an existing row.',
      result: 'The journal keeps the newer entry. When the server already has a later edit, it returns that version so the client can reconcile its copy.',
      milestones: [
        { when: 'Sep 2026', event: 'Mobile app, shared code and database schema recorded in the repository.' },
        { when: 'Nov 2026', event: 'Journal integrity and sync updates.' },
        { when: 'Dec 2026', event: 'Web sign-in fixes and updated interface documentation.' },
      ],
      schema: [['users', '1 → 0..1', 'profiles'], ['users', '1 → many', 'logged_meals'], ['users', '1 → many', 'activity_stats']],
    },
    stack: ['React Native', 'Expo', 'Express', 'TypeScript', 'PostgreSQL', 'Drizzle ORM'],
    features: [
      {
        title: 'Implementation areas',
        items: [
          'Mobile client built with React Native and Expo',
          'Backend API written in Express with TypeScript',
          'Meal entries stored in PostgreSQL through Drizzle ORM',
          'Metabolism and calorie-needs estimation using the Mifflin–St Jeor equation',
          'Interface and user-experience development for the mobile app',
          'Mobile client connected to the REST API',
          'Seven and 30-day nutrition and spending trends, averaging calories over logged days only',
        ],
      },
    ],
    takeaways: [
      'End-to-end flow: how a mobile client communicates with a backend API and database',
      'Modeling and persisting application data through an ORM',
      'Turning a published formula into product logic',
    ],
    links: [
      { label: 'View repository', url: 'https://github.com/Daff77/better-life', kind: 'repo' },
    ],
    media: [
      { src: betterLifeDashboard, alt: 'Better Life · Daily dashboard', caption: 'Daily dashboard' },
      { src: betterLifeJournal, alt: 'Better Life · Energy, macros and daily journal', caption: 'Energy, macros and daily journal' },
      { src: betterLifeMealLog, alt: 'Better Life · Meal logging', caption: 'Meal logging' },
      { src: betterLifeRecipes, alt: 'Better Life · Recipe catalog', caption: 'Recipe catalog' },
      { src: betterLifeInsights, alt: 'Better Life · Nutrition tools and meal inspiration', caption: 'Nutrition tools and meal inspiration' },
      { src: betterLifeAssistant, alt: 'Better Life AI assistant suggesting meals for a Rp 20,000 daily budget', caption: 'AI assistant for budget-friendly meals' },
      { src: betterLifeProfile, alt: 'Better Life · Profile and nutrition targets', caption: 'Profile and nutrition targets' },
    ],
  },
  {
    id: 'rapidmind',
    name: 'RapidMind',
    featured: true,
    category: 'Web app · Social impact',
    filter: 'web',
    context: 'Silver medal · WYIIA 2026 · University Social Sciences',
    stage: 'Working Prototype',
    accent: '#1E2A3A',
    summary: 'A working web prototype that helps disaster volunteers record and organize initial psychological assessments.',
    overview: [
      'RapidMind is a working web prototype for initial psychological triage in emergencies and disaster-affected areas. It gives volunteers a structured way to record assessments.',
      'In a disaster, volunteers may meet many people with very different conditions and needs. RapidMind explores a digital approach to collecting initial information, managing that data, and supporting the triage process.',
    ],
    problem: 'Field volunteers need to capture initial information quickly and consistently, often on mobile devices and in difficult conditions — and ad-hoc notes are hard to organize afterwards.',
    goal: 'Give volunteers a structured, mobile-friendly recording flow, and give coordinators one place to review the data that comes in.',
    architecture: [
      { label: 'Volunteer', detail: 'Mobile web', description: 'The volunteer chooses an input mode and records responses. Voice input offers another way to fill in fields.' },
      { label: 'Review', detail: 'Assessment summary', description: 'The review screen brings the recorded responses together for a human check. Any suggested priority is experimental.' },
      { label: 'Coordinator', detail: 'Dashboard', description: 'The team dashboard groups incoming records for review. The AI/ML component remains exploratory.' },
    ],
    study: {
      tour: '/tours/rapidmind.mp4',
      challenge: 'A volunteer in the field needs a short recording flow. A coordinator needs consistent information across many records.',
      solution: 'The prototype separates mobile entry, a review step and the team dashboard. Volunteers can use voice input and switch between Indonesian and English.',
      result: 'The prototype connects individual assessments to team review. RAPID-MIND won a silver medal in the university Social Sciences category at WYIIA 2026.',
      milestones: [
        { when: 'Sep 2026', event: 'Initial triage workflow and hospital user roles.' },
        { when: 'Oct 2026', event: 'Updates to the staff review workspace.' },
        { when: 'Dec 2026', event: 'Laravel and Vue edition published on GitHub.' },
      ],
    },
    stack: ['Laravel', 'Vue', 'TypeScript', 'Inertia.js', 'Tailwind CSS', 'PostgreSQL + PostGIS', 'Dexie.js', 'Whisper (Transformers.js)'],
    features: [
      {
        title: 'Prototype features',
        items: [
          'Volunteer interface — a responsive, mobile-first recording flow, with voice input as an alternative way to fill in data',
          'Admin dashboard — managing and monitoring incoming information',
          'AI/ML module — exploring how intelligent features could support the system',
          'Multilingual interface — Indonesian and English, with consistent translations',
        ],
      },
    ],
    workAreas: {
      title: 'My contribution',
      items: [
        'I integrated a rule-based workflow that combines SRQ-20 scores, risk indicators and daily functioning into four review priorities (T0–T3). The prototype flags urgent cases for professional review independently of the total score.',
      ],
    },
    takeaways: [
      'Designing for a specific user and context — volunteers in the field',
      'Combining interface design, operational needs, data management, and AI/ML exploration in one system',
    ],
    scopeNote: 'RapidMind is a decision-support prototype. Its triage recommendations have not been clinically validated and do not replace professional assessment.',
    links: [{ label: 'View repository', url: 'https://github.com/Daff77/RAPID-MINDv2', kind: 'repo' }],
    media: [
      {
        src: rapidMind8,
        alt: 'RapidMind verbal and adaptive non-verbal screening modes',
        caption: 'Verbal and adaptive non-verbal modes',
      },
      { src: rapidMind10, alt: 'RapidMind prototype assessment flow', caption: 'Prototype assessment flow' },
      { src: rapidMind11, alt: 'RapidMind assessment review and triage recommendation', caption: 'Assessment review and triage recommendation' },
      { src: rapidMind12, alt: 'RapidMind T0 emergency verification flow', caption: 'T0 emergency verification' },
      { src: rapidMind13, alt: 'RapidMind healthcare dashboard for triage management', caption: 'Healthcare triage dashboard' },
    ],
  },
  {
    id: 'camhub',
    name: 'CamHUB',
    featured: true,
    category: 'Backend & systems integration',
    filter: 'systems',
    context: 'Exploration project',
    stage: 'Exploration',
    accent: '#26282B',
    summary: 'A camera-service manager exploring one-click startup, a Python process manager, and port-based service monitoring.',
    overview: [
      'CamHUB is an exploration into managing camera and video services. The focus is simplifying how several camera services are started through a single control flow, and providing a way to check the status of the services that are running.',
      'It explores how a management app, backend processes, camera services, and network ports relate to each other — with the technical goal of removing the need to start every component by hand.',
    ],
    problem: "Running several camera and streaming services means starting each component manually and guessing whether it's actually up.",
    goal: 'Control multiple camera services from one place and see their status at a glance.',
    architecture: [
      { label: 'Dashboard', detail: 'Run all', description: 'One action starts the configured group. The dashboard can still show a separate status for each service.' },
      { label: 'REST API', detail: '/api/services/*', description: 'The internal endpoints carry service commands and status requests between the interface and the Python manager.' },
      { label: 'Manager', detail: 'Python', description: 'The manager in server.py starts and stops child processes on Windows using service configuration files.' },
      { label: 'Services', detail: 'Ports 8080–8082', description: 'Each monitored port provides a separate signal. An open port alone cannot establish whether a camera is delivering usable frames.' },
    ],
    study: {
      tour: '/tours/camhub.mp4',
      challenge: 'Starting the camera stack meant opening services one by one. A running process could still be waiting for its port to become available.',
      solution: 'A Python manager groups startup commands behind one action and exposes status through an internal REST API. Each service has its own port check.',
      result: 'The dashboard combines group startup with individual service status. Checking the actual stream remains a separate step.',
      milestones: [
        { when: 'Oct 2026', event: 'First repository version and dashboard redesign.' },
        { when: 'Nov 2026', event: 'Multi-camera support and stream recovery fixes.' },
        { when: 'Dec 2026', event: 'Setup guide and dashboard screenshots.' },
      ],
    },
    contribution: ['I integrated YOLOv5n with ONNX Runtime for local object detection on IP camera feeds. I mapped 16 classes to four categories and filtered duplicate detections within each class.'],
    stack: ['Python', 'YOLOv5n', 'ONNX Runtime', 'REST API', 'Windows process management', 'V380Decoder-Fork', '.NET (dotnet run)'],
    features: [
      {
        title: 'Capabilities explored',
        items: [
          'One-Click Run All — starting several camera services at once',
          'Process-manager backend in server.py that manages child processes on Windows',
          'Internal REST API grouped under /api/services/* for checking and managing services',
          'Port-based service monitoring (8080, 8081, and 8082 in the tested configuration)',
          'Process lifecycle — starting and stopping services',
          'Configuration files that define the services',
          'Integration with a camera decoder and streaming services, including port 8554',
        ],
      },
    ],
    takeaways: [
      'Managing application processes and their lifecycle',
      'Communication between services and integration of external components',
      'Automating operational steps that used to be manual',
    ],
    scopeNote: 'An exploration project — not every feature is production-ready.',
    links: [{ label: 'View repository', url: 'https://github.com/Daff77/CamHUB', kind: 'repo' }],
    media: [
      { src: camHubDashboard, alt: 'CamHUB · Camera health and stream performance', caption: 'Camera health and stream performance' },
      { src: camHubLive, alt: 'CamHUB · Live view and multi-lens camera controls', caption: 'Live view and multi-lens camera controls' },
      { src: camHubPlayback, alt: 'CamHUB · Recording playback and local archive', caption: 'Recording playback and local archive' },
      { src: camHubEvents, alt: 'CamHUB · Motion and AI detection events', caption: 'Motion and AI detection events' },
    ],
  },
  {
    id: 'pos-cafe',
    name: 'NomCherry Café POS',
    featured: true,
    category: 'Web application',
    filter: 'web',
    context: 'Four-person team · Point of sale and inventory',
    stage: 'Academic Project',
    accent: '#3A2F24',
    summary: 'A web-based point of sale for café checkout, multi-branch inventory, and sales reporting.',
    overview: [
      'NomCherry Café POS brings checkout, product management, stock tracking, and sales reports into one browser-based application.',
      'I contributed to both the Java Swing desktop version and the Express web version as part of a four-person academic team.',
    ],
    problem: 'Café operations need sales, product data, and stock levels recorded consistently and easy to access.',
    goal: 'Combine transaction recording and inventory management with a relational database behind each version.',
    architecture: [
      { label: 'Checkout', detail: 'JavaScript', description: 'The browser submits the cart with an idempotency key. A retry of the same checkout can reuse that key.' },
      { label: 'Order API', detail: 'Node.js · Express', description: 'The controller checks the active branch and compares the request with any previous checkout under that key. A changed order produces a conflict.' },
      { label: 'Inventory', detail: 'SQLite', description: 'The transaction records the order and reduces stock for the matching branch and menu item only if enough units remain.' },
    ],
    study: {
      tour: '/tours/pos-cafe.mp4',
      challenge: 'If a receipt takes too long to appear, a cashier might submit the same sale again. That could subtract stock twice.',
      solution: 'The web version records a checkout key with the order. It checks the key inside the same transaction that updates branch inventory and records payment.',
      result: 'A matching retry can return the existing receipt. Reusing the key for a different cart produces a conflict and leaves the original order intact.',
      milestones: [
        { when: 'Nov 2025', event: 'First files added to the café repository.' },
        { when: 'Nov 2026', event: 'Web checkout, branch inventory and reporting. The Java Swing version is archived.' },
        { when: 'Dec 2026', event: 'Checkout recovery and inventory safeguards.' },
      ],
      schema: [['cabang', '1 → many', 'pesanan'], ['pesanan', '1 → many', 'detail_pesanan'], ['menu', '1 → many', 'detail_pesanan'], ['cabang', '1 → many', 'stok_cabang'], ['menu', '1 → many', 'stok_cabang']],
    },
    contribution: ['I worked on both the Java Swing desktop app and the Express web app in a team of four. The checkout flow here describes the team’s web implementation.'],
    stack: ['JavaScript', 'Node.js', 'Express', 'SQLite'],
    features: [
      {
        title: 'System functions',
        items: [
          'Product data management',
          'Sales transaction recording',
          'Multi-branch stock and inventory management',
          'SQL reports group order counts, transaction totals and net sales into eight three-hour intervals per day',
          'Role-based access for café staff',
        ],
      },
    ],
    takeaways: [
      'Keeping stock consistent when a checkout request is retried',
      'Relational database design and integration',
      'Building software around operational needs',
    ],
    links: [
      { label: 'View repository', url: 'https://github.com/Daff77/ProjekCafePBO', kind: 'repo' },
    ],
    media: [
      {
        src: nomCherryCatalog,
        alt: 'NomCherry Café product catalog in the web app',
        caption: 'Product catalog',
      },
      {
        src: nomCherryReports,
        alt: 'NomCherry Café sales reports in the web app',
        caption: 'Sales reporting',
      },
      { src: nomCherryLogin, alt: 'NomCherry Café web sign-in page', caption: 'Staff sign-in' },
    ],
  },
  {
    id: 'cifar10-cnn-svm',
    name: 'CNN + SVM on CIFAR-10',
    featured: false,
    category: 'Machine learning · Computer vision',
    filter: 'ml',
    context: 'Learning experiment',
    stage: 'Learning project',
    accent: '#232B30',
    summary: 'Combining RGB and grayscale CNN features increased SVM accuracy from 93.20% to 95.14% on 10,000 test images.',
    overview: [
      'I used a CNN to extract features from each image in three forms, one RGB and two grayscale. I trained an SVM on the combined representation and compared it with RGB features alone.',
    ],
    architecture: [
      { label: 'CIFAR-10', detail: 'Image dataset' },
      { label: 'CNN', detail: 'Feature extraction' },
      { label: 'SVM', detail: 'Classification' },
    ],
    stack: ['Python', 'TensorFlow', 'Scikit-learn', 'NumPy'],
    features: [
      {
        title: 'What I explored',
        items: [
          'Understanding the CIFAR-10 dataset',
          'Image data preprocessing',
          'Convolutional Neural Networks',
          'Support Vector Machines',
          'Comparing RGB features with a combined feature set',
          'Evaluating model performance',
        ],
      },
    ],
    takeaways: ['The combined representation improved test accuracy by 1.94 percentage points on this dataset.'],
    links: [{ label: 'View repository', url: 'https://github.com/Daff77/CIFAR-10-CNN-SVM-Feature-Engineering', kind: 'repo' }],
    media: [
      {
        src: cifarSamples,
        alt: 'Five original 32 × 32 RGB samples from CIFAR-10 showing a cat, truck, bird, car and deer.',
      },
    ],
  },
  {
    id: 'iris-decision-tree',
    name: 'Decision Tree on Iris',
    featured: false,
    category: 'Machine learning · Classification',
    filter: 'ml',
    context: 'Learning experiment',
    stage: 'Learning project',
    accent: '#2A2E26',
    summary: 'A classic classification workflow — preprocessing, train/test split, a Decision Tree, and hyperparameter search with GridSearchCV.',
    overview: [
      'A classification experiment using the Iris dataset and a Decision Tree classifier, covering the core machine-learning workflow from preprocessing and data splitting to training and evaluation.',
    ],
    architecture: [
      { label: 'Iris dataset' },
      { label: 'Preprocessing', detail: 'StandardScaler' },
      { label: 'Decision Tree', detail: 'GridSearchCV' },
    ],
    stack: ['Python', 'Scikit-learn'],
    features: [
      {
        title: 'What I explored',
        items: [
          'Working with the Iris dataset',
          'Data preprocessing with StandardScaler',
          'Splitting training and testing data',
          'Decision Tree Classifier',
          'Evaluating accuracy',
          'Hyperparameter search with GridSearchCV',
          'Linear Discriminant Analysis (LDA) as part of the learning process',
        ],
      },
    ],
    links: [],
    media: [
      {
        src: irisDecisionTree,
        alt: 'Decision tree classifying Iris setosa, versicolor and virginica by petal width, petal length and sepal length.',
      },
    ],
  },
];

export const PROJECT_FILTERS: { id: 'all' | ProjectFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'systems', label: 'Systems & media' },
  { id: 'desktop', label: 'Desktop' },
  { id: 'ml', label: 'Machine learning' },
];

export const getProject = (id?: string) => PROJECTS.find((p) => p.id === id);
export const FEATURED = PROJECTS.filter((p) => p.featured);
export const EXPERIMENTS = PROJECTS.filter((p) => !p.featured);

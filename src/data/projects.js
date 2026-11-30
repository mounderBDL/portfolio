export const projects = [
  {
    slug: 'lunelle',
    name: 'Lunelle',
    kanji: '月',
    color: '#c8102e',
    year: '2026',
    tagline: 'An online perfume shop for an Algerian brand, with cash-on-delivery checkout and a private admin dashboard gives complete control to run the shop.',
    role: 'Full-Stack Developer',
    type: 'Web platform',
    stack: ['Next.js', 'Spring Boot', 'PostgreSQL', 'Docker'],
    live: 'https://lunelle.cloud',         
    repo: null,                            
    cover: 'cover',
    cardFit: 'contain',
    cardBg: '#f3e9d8',
    overview: [
      'Lunelle is a young Algerian perfume brand selling perfrumary products.',
      'The owner needed a real shop of her own not a generic template, all in one place to run orders, stock and costs and full control over the website without a developer.',
      'I designed and built the whole platform on my own: a French and English storefront with all needed details, a guest checkout made for cash on delivery, an owner and staff studio(dashboard), and a direct connection to the delivery agency service through API.',
    ],
    gallery: [
      { file: 'desktop-1', kind: 'desktop', caption: 'Home page' },
      { file: 'desktop-2', kind: 'desktop', caption: 'Lunelle studio (home screen)' },
      { file: 'mobile-1', kind: 'mobile', caption: 'TODO — Mobile home' },
      { file: 'mobile-2', kind: 'mobile', caption: 'TODO — Mobile menu' },
      { file: 'mobile-3', kind: 'mobile', caption: 'TODO — Mobile detail' },
      { file: 'desktop-3', kind: 'desktop', caption: 'Lunelle studio (products screen)' },
      { file: 'desktop-4', kind: 'desktop', caption: 'Lunelle studio (orders screen)' },
    ],
    features: [
      {
        title: 'User friendly UI',
        text: 'The website has a modern and simple UI to give customers an easy navigation and checkout with the best experience with EN/FR languages',
      },
      {
        title: 'Checkout built for Algeria',
        text: 'Guest checkout with cash on delivery only. Customers provide the necessary info then confirm the checkout. Delivery fees are calculated per wilaya, and an idempotency key on every order stops a double tap from creating two orders.',
      },
      {
        title: 'Delivery agency API integration',
        text: 'One button creates the parcel directly to the delivery agency account for a confirmed order and saves its tracking number on the order. A sync tool imports all wilayas, communes, offices and delivery fees from the API, pacing its requests and retrying when the API rate limit is hit, so the delivery data never has to be typed by hand.',
      },
      {
        title: 'A studio with real numbers',
        text: 'A private studio for the owner and her staff, with permissions enforced on the server: staff handle orders, and only the owner sees costs and profit. It covers order editing, stock history, statistics and monthly costs, with net profit computed on delivered orders only.',
      },
      { title: 'Containerised deployment', text: 'Dockerised services behind Caddy on a VPS, built and published by GitHub Actions, with automated database backups.' },
    ],
    stackGroups: [
      { label: 'Front-end', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'] },
      { label: 'Back-end', items: ['Java', 'Spring Boot', 'Flyway', 'PostgreSQL'] },
      { label: 'Infra', items: ['Docker', 'Docker Compose', 'Caddy', 'GitHub Actions', 'GHCR'] },
    ],
    architecture: 'Next.js → Spring Boot REST API → PostgreSQL · Docker Compose · Caddy on a VPS',
  },

  {
    slug: 'smartdzmeal',
    name: 'SmartDzMeal',
    kanji: '食',
    color: '#3b3f9e',
    year: '2026',
    tagline: 'An AI mobile app that recognises dishes from a single photo and breaks them down into ingredients, calories and macros, fully offline.',
    role: 'Dataset & Mobile App Developer',
    type: 'Mobile app',
    stack: ['Flutter', 'TensorFlow Lite', 'Firebase'],
    live: 'https://smartdzmeal.netlify.app/',
    repo: null,
    cover: 'cover',
    overview: [
      'Logging meals by hand takes minutes and most people give up. The food recognition apps that exist barely know Algerian cuisine, only give one opaque calorie number, and stop working without an internet connection.',
      'SmartDzMeal is my master’s thesis project, built in a team of two. You take a photo of your meal, an on-device model recognises the dish, and the app breaks it down into its ingredients with default portions that you can adjust before saving it to your daily log.',
      'We built the Algerian food dataset from scratch, trained and benchmarked several deep learning models, and shipped the best one inside a Flutter app that works entirely offline, with daily calorie goals, macro stats and meal history synced across devices.',
    ],
    gallery: [
      { file: 'desktop-1', kind: 'desktop', caption: 'Landing page' },
      { file: 'mobile-1', kind: 'mobile', caption: 'Sign in' },
      { file: 'mobile-2', kind: 'mobile', caption: 'Home: daily goal & meals' },
      { file: 'mobile-3', kind: 'mobile', caption: 'AI recognition result' },
      { file: 'mobile-4', kind: 'mobile', caption: 'Editable ingredients' },
      { file: 'mobile-5', kind: 'mobile', caption: 'Calories & nutrition' },
      { file: 'mobile-6', kind: 'mobile', caption: 'Stats screen' },
    ],
    features: [
      {
        title: 'Recognises Algerian food',
        text: '33 dish classes, from couscous, chourba, bourek and tajine zitoune to the international food people actually eat in Algeria. The model reaches 90.05% test accuracy and 96.75% top-3 accuracy, with a macro F1 score of 0.90.',
      },
      {
        title: 'Works fully offline',
        text: 'The TensorFlow Lite model runs on the phone and the nutrition database lives in SQLite, seeded on first launch. Photos never leave the device, and internet is only needed to sign in and to sync history in the background.',
      },
      {
        title: 'Transparent, editable nutrition',
        text: 'Instead of one calorie number, each dish is broken into its ingredients with default weights (couscous: meat 80 g, chickpeas 50 g, carrots 40 g…). Users adjust the portions and calories, protein, carbs and fats update instantly. Below 60% confidence, the app offers a retake or manual search across 50+ foods.',
      },
      {
        title: 'A dataset built from scratch',
        text: 'No public dataset of Algerian food existed, so we built one: 31,008 images from Food-101, a bilingual web-scraping script (English, French and Arabic keywords) and our own photos of home-cooked meals, cleaned with MD5 de-duplication and a manual review of every image.',
      },
      {
        title: 'Model trained and benchmarked',
        text: 'EfficientNetV2-S fine-tuned with transfer learning in two phases on a Kaggle T4 GPU, with augmentation and a custom classification head. It beat EfficientNet B0 (81.07%) and B1 (82.81%), along with focal-loss and class-weighting variants.',
      },
    ],
    stackGroups: [
      { label: 'Mobile', items: ['Flutter', 'Dart', 'TensorFlow Lite', 'SQLite'] },
      { label: 'AI', items: ['Python', 'TensorFlow', 'Keras', 'EfficientNetV2-S', 'Kaggle'] },
      { label: 'Cloud', items: ['Firebase Auth', 'Cloud Firestore'] },
    ],
    architecture: 'Flutter app → on-device TensorFlow Lite model + SQLite nutrition database · Firebase Auth + Firestore sync',
  },

  {
    slug: 'nexusai',
    name: 'NexusAI',
    kanji: '繋',
    color: '#9a7432',
    year: '2026',
    tagline: 'An internal AI assistant for a textile manufacturer that reads the company inbox, drafts professional replies and answers staff through a chat agent that uses tools.',
    role: 'Full-Stack & AI Developer',
    type: 'Internal web app · AI agent',
    stack: ['React', 'FastAPI', 'PostgreSQL', 'Gemini'],
    live: null,
    repo: null,
    cover: 'cover',
    overview: [
      'The commercial team of a textile manufacturer answers a steady stream of emails from customers, suppliers and logistics partners, mostly in French and mostly by hand.',
      'NexusAI brings that work into one private web app. It pulls new emails from the company mailbox on its own, lets Gemini draft a professional reply in the company’s language and tone, and leaves the final review and send to the team.',
      'Next to the inbox, a chat assistant lets staff ask questions in plain language. It works as an agent: it decides when to call tools such as listing emails or drafting a reply, and shows each step it took.',
    ],
    gallery: [
      { file: 'desktop-1', kind: 'desktop', caption: 'Dashboard' },
      { file: 'desktop-2', kind: 'desktop', caption: 'Inbox & AI-drafted reply' },
      { file: 'desktop-3', kind: 'desktop', caption: 'NexusAI chat assistant' },
      { file: 'desktop-4', kind: 'desktop', caption: 'Mailbox settings' },
    ],
    features: [
      {
        title: 'An inbox that fills itself',
        text: 'A background task connects to the company mailbox over IMAP every minute, imports new unread emails and skips anything already imported, so the team always works from an up-to-date inbox without copying a single message.',
      },
      {
        title: 'AI-drafted replies, human-approved',
        text: 'Gemini writes a ready-to-send reply in the company’s language and tone. It never invents details, and asks politely for anything missing. The team reviews and edits it, then sends it over SMTP, with every email tracked from New to Draft to Sent.',
      },
      {
        title: 'A chat agent with tools',
        text: 'The assistant uses Gemini function calling to list emails or draft replies on its own, chaining up to five tool calls per question. Each call appears as a card in the chat, and conversations are saved as sessions. Tools for the company database and documents are planned, and until then the agent says plainly that they aren’t connected.',
      },
      {
        title: 'Resilient AI calls',
        text: 'Requests fall back across three Gemini models, with automatic retries and growing delays on server errors, so a busy or failing model doesn’t stop the team’s work.',
      },
      {
        title: 'Secure by design',
        text: 'Logins use JWT in HTTP-only cookies and bcrypt-hashed passwords. Mailbox credentials are encrypted in the database and managed from the Settings page, and the backend is covered by 45 automated tests.',
      },
    ],
    stackGroups: [
      { label: 'Front-end', items: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'] },
      { label: 'Back-end', items: ['Python', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'pytest'] },
      { label: 'AI & email', items: ['Google Gemini', 'Function calling', 'IMAP', 'SMTP'] },
    ],
    architecture: 'React SPA → FastAPI REST API → PostgreSQL · Gemini API (function calling) · company mailbox over IMAP / SMTP',
  },
];

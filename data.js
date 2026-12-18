/* ══════════════════════════════════════════════════════════
   PORTFOLIO CONFIGURATION — SOPULUCHUKWU DIVINE OBI
   Single source of truth for profile, projects, CV, & links.
══════════════════════════════════════════════════════════ */

window.PORTFOLIO_DATA = {
  /* ── CANDIDATE PROFILE ── */
  profile: {
    name: 'Sopuluchukwu Divine Obi',
    shortName: 'Sopuluchukwu Obi',
    monogram: 'SO',
    handle: '@obisopulu',
    role: 'Full-Stack Developer',
    roleLine: 'TypeScript · Vue.js · React · Node.js · PHP · AI-Native Workflows',
    tagline: 'Clear Yet Modern',
    availability: 'Open to Full-Stack & Frontend Roles · Germany / Remote',
    location: 'Chemnitz & Berlin, Germany · Remote',
    yearsExperience: '10+ Years',
    studioName: 'CARDNAL RG',
    studioUrl: 'https://cardnalrg.com/',
    email: 'obisopulu@gmail.com',
    phone: '+49 178 586 2945',
    phoneHref: 'tel:+491785862945',
    github: 'https://github.com/obisopulu',
    linkedin: 'https://www.linkedin.com/in/sopuluchukwu-obi/', // TODO: Verify your exact LinkedIn URL slug
    twitter: 'https://x.com/cardnalrg', // TODO: Update if you prefer a personal X handle
    resumeUrl: '', // TODO: Optional — drop your PDF at 'assets/cv.pdf' to link directly; otherwise opens Print CV
    heroSummary:
      'Versatile Full-Stack Developer (M.Sc., TU Chemnitz) building scalable SaaS platforms, design systems, and robust APIs across TypeScript, Vue.js, React, Node.js, and PHP — accelerated by practical multi-agent AI engineering workflows.',
    closingHeadline: 'Let\'s build something',
    closingEmphasis: 'lasting.',
    closingNote:
      'Based in Chemnitz, Germany (open to Berlin, hybrid, and remote roles across Europe). Happy to walk through production SaaS architecture, design systems, or live demos.'
  },

  /* ── PROJECT CATEGORIES ── */
  categories: [
    { key: 'all',       label: 'ALL SELECTED' },
    { key: 'platforms', label: 'WEB PLATFORMS' },
    { key: 'systems',   label: 'SYSTEMS & WASM' },
    { key: 'devtools',  label: 'DEV & TEAM TOOLS' },
    { key: 'mobile',    label: 'MOBILE & GAMES' }
  ],

  /* ── CURATED FLAGSHIP PROJECTS (12) ──
     Live demos point to cardnalrg.com or external production URLs so this
     GitHub Pages repository remains fast and lightweight. */
  projects: [
    {
      id: 'dusts',
      catalog: 'PR01',
      name: 'DUSTS INTERACTIVE',
      category: 'platforms',
      type: 'FULL-STACK WEB PORTAL',
      year: '2026',
      role: 'Lead Full-Stack Developer',
      tagline: 'Cinematic game studio web portal & live tournament leaderboard platform.',
      summary:
        'Designed and engineered the production web platform for Dusts Interactive, supporting live player leaderboards, tournament feeds, and game showcases for multiplayer titles Tribesmen and Quest: Wild Mission.',
      highlights: [
        'Built backend leaderboard APIs and relational tournament storage in PHP and MySQL with low-latency ranked queries.',
        'Crafted responsive, high-contrast studio showcase UI with zero third-party CSS frameworks.',
        'Integrated live game metadata and store deep-links across web, iOS, and Android channels.'
      ],
      tech: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
      liveUrl: 'https://dustsinteractive.com',
      repoUrl: null,
      status: 'LIVE',
      icon: 'assets/icons/dusts-icon.svg'
    },
    {
      id: 'tribesmen',
      catalog: 'PR02',
      name: 'TRIBESMEN',
      category: 'mobile',
      type: 'MOBILE GAME · iOS & ANDROID',
      year: '2026',
      role: 'Game & Mobile Developer',
      tagline: 'Published competitive crowd-arena multiplayer mobile game on App Store & Google Play.',
      summary:
        'End-to-end engineering, 3D asset integration, and release of a fast-paced competitive crowd-arena game where players recruit villagers, scale swarms in real time, and outmaneuver rival tribes across iOS and Android devices.',
      highlights: [
        'Engineered responsive crowd-flocking AI, collision resolution, and 60 FPS mobile performance budgets in Unity 3D & C#.',
        'Managed cross-platform builds, store compliance, and live production releases on both Apple App Store and Google Play.',
        'Connected tournament progression with external Dusts Interactive leaderboard services.'
      ],
      tech: ['Unity 3D', 'C#', 'Blender 3D', 'iOS', 'Android'],
      liveUrl: 'https://apps.apple.com/ru/app/tribesmen/id6756939547?l=en-GB',
      appStore: 'https://apps.apple.com/ru/app/tribesmen/id6756939547?l=en-GB',
      playStore: 'https://play.google.com/store/apps/details?id=com.DustInteractive.Tribesmen&hl=en',
      repoUrl: null,
      status: 'APP STORE · PLAY',
      icon: 'assets/icons/tribesmen-icon.svg'
    },
    {
      id: 'micmac',
      catalog: 'PR03',
      name: 'MIC-MAC CONCRETE',
      category: 'platforms',
      type: 'CORPORATE WEB PLATFORM',
      year: '2026',
      role: 'Frontend & UI Engineer',
      tagline: 'Data-driven corporate website and industrial product catalog with adaptive theming.',
      summary:
        'Production web presence and structured catalog for Mic-Mac Global Concrete Ltd, showcasing industrial concrete poles, interlocking paving stones, and large-scale civil construction projects.',
      highlights: [
        'Architected a structured product catalog with system-aware dark and light theming.',
        'Optimized semantic markup, responsive media loading, and accessibility for fast mobile field browsing.',
        'Delivered a maintainable static architecture requiring zero ongoing server maintenance.'
      ],
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
      liveUrl: 'https://cardnalrg.com/apps/micmac/',
      repoUrl: 'https://github.com/obisopulu/cardnal-rg',
      status: 'LIVE',
      icon: 'assets/icons/micmac-icon.svg'
    },
    {
      id: 'weather',
      catalog: 'PR04',
      name: 'EARTH CONTROL CENTER',
      category: 'platforms',
      type: 'GLOBAL DATA PLATFORM',
      year: '2026',
      role: 'Solo Developer',
      tagline: '12-mode planetary telemetry and real-time atmospheric visualization platform.',
      summary:
        'Interactive planetary visualization interface unifying 12 live meteorological and geophysical display modes powered by Open-Meteo APIs, engineered for smooth frame rates in vanilla JavaScript.',
      highlights: [
        'Consumes and normalizes live multi-parameter global telemetry from Open-Meteo REST endpoints.',
        'Implemented 12 distinct data visualization layers with instant mode switching and responsive controls.',
        'Zero external UI framework overhead — fast initial paint and crisp interaction responsiveness.'
      ],
      tech: ['JavaScript', 'Open-Meteo API', 'HTML5', 'CSS3'],
      liveUrl: 'https://cardnalrg.com/apps/weather/',
      repoUrl: 'https://github.com/obisopulu/cardnal-rg',
      status: 'LIVE',
      icon: 'assets/icons/earth-os-logo.svg'
    },
    {
      id: 'align',
      catalog: 'PR05',
      name: 'ALIGN',
      category: 'devtools',
      type: 'PEER-TO-PEER COLLABORATION',
      year: '2026',
      role: 'Creator & Engineer',
      tagline: 'Serverless agile planning poker running over direct WebRTC peer connections.',
      summary:
        'Instant sprint estimation workspace requiring no signup or backend persistence. Engineering teams join rooms directly via WebRTC with Fibonacci voting, host reveal controls, themes, and synthesized Web Audio cues.',
      highlights: [
        'Implemented direct browser-to-browser state synchronization using WebRTC data channels.',
        'Designed anti-anchoring vote masking, host room controls, and procedural sound cues via Web Audio API.',
        'Eliminates account friction so distributed Scrum teams can estimate stories in seconds.'
      ],
      tech: ['WebRTC', 'Web Audio API', 'JavaScript', 'HTML/CSS'],
      liveUrl: 'https://cardnalrg.com/apps/align/',
      repoUrl: 'https://github.com/obisopulu/cardnal-rg',
      status: 'LIVE',
      icon: 'assets/icons/align-icon.svg'
    },
    {
      id: 'keeper',
      catalog: 'PR06',
      name: 'KEEPER',
      category: 'systems',
      type: 'ZERO-KNOWLEDGE SECURITY',
      year: '2026',
      role: 'Creator & Engineer',
      tagline: 'In-browser .env file encryptor and secret sharer using WebCrypto AES-GCM.',
      summary:
        'Zero-knowledge secret sharing tool for engineering teams. Encrypts .env files client-side via the native WebCrypto API (AES-GCM) before ciphertext ever touches Firebase Realtime Database.',
      highlights: [
        'Uses native SubtleCrypto AES-GCM authenticated encryption so plaintext keys never leave the browser.',
        'Generates shareable decryption links with client-side key fragments that servers cannot inspect.',
        'Paired with Firebase RTDB for fast ephemeral storage and clean one-click secret retrieval.'
      ],
      tech: ['WebCrypto API', 'AES-GCM', 'Firebase RTDB', 'JavaScript'],
      liveUrl: 'https://cardnalrg.com/apps/keeper/',
      repoUrl: 'https://github.com/obisopulu/cardnal-rg',
      status: 'LIVE',
      icon: 'assets/icons/keeper-icon.svg'
    },
    {
      id: 'converter',
      catalog: 'PR07',
      name: 'CONVERTER',
      category: 'systems',
      type: 'WEBASSEMBLY MEDIA ENGINE',
      year: '2026',
      role: 'Creator & Engineer',
      tagline: 'Privacy-first in-browser media transcoder (.HEIC, .MOV, .MP4) powered by FFmpeg.wasm.',
      summary:
        'Browser-native media transcoding workbench compiling FFmpeg to WebAssembly so users convert video and image formats directly on-device with zero cloud file uploads.',
      highlights: [
        'Orchestrates FFmpeg.wasm virtual filesystem pipelines cleanly inside browser memory constraints.',
        'Handles cross-format transcoding (.HEIC to .JPG, .MOV to .MP4) with progress telemetry and cancellation.',
        'Zero backend compute cost and strict local-only privacy guarantees.'
      ],
      tech: ['FFmpeg.wasm', 'WebAssembly', 'JavaScript', 'HTML/CSS'],
      liveUrl: 'https://cardnalrg.com/apps/converter/',
      repoUrl: 'https://github.com/obisopulu/cardnal-rg',
      status: 'LIVE',
      icon: 'assets/icons/converter-icon.svg'
    },
    {
      id: 'compress-video-to-size',
      catalog: 'PR08',
      name: 'COMPRESS VIDEO TO SIZE',
      category: 'systems',
      type: 'WEBCODECS PIPELINE',
      year: '2026',
      role: 'Creator & Engineer',
      tagline: 'Deterministic in-browser video compressor targeting exact MB file size budgets.',
      summary:
        'Client-side video compression engine that calculates exact target bitrates from clip duration and dynamically scales resolution to hit strict file size limits (Discord, Slack, Email, WhatsApp) without server uploads.',
      highlights: [
        'Computes precise audio/video bitrate budgets from clip duration and user-defined MB targets.',
        'Leverages native WebCodecs and MediaRecorder APIs for hardware-accelerated client-side encoding.',
        'Served as the shared core architecture powering 15+ specialized video & GIF studio tools.'
      ],
      tech: ['WebCodecs', 'MediaRecorder', 'JavaScript', 'Canvas'],
      liveUrl: 'https://cardnalrg.com/apps/compress-video-to-size/',
      repoUrl: 'https://github.com/obisopulu/cardnal-rg',
      status: 'LIVE',
      icon: 'assets/icons/compress-video-to-size-icon.svg'
    },
    {
      id: 'retro',
      catalog: 'PR09',
      name: 'RETRACE',
      category: 'devtools',
      type: 'AGILE TEAM WORKSPACE',
      year: '2026',
      role: 'Creator & Engineer',
      tagline: 'Sprint retrospective board with 4 templates, vote masking, timer, and Markdown export.',
      summary:
        'Lightweight agile retrospective tool built for engineering teams. Features Classic, Start/Stop/Continue, 4Ls, and Mad/Sad/Glad boards, blind card reveal to prevent anchoring bias, and one-click Markdown export.',
      highlights: [
        'Persists multiple isolated team boards locally via structured localStorage state management.',
        'Includes hide/reveal card masking, dot-voting, built-in facilitation timer, and clean Markdown export.',
        'Zero dependencies and instant load time for frictionless sprint ceremonies.'
      ],
      tech: ['JavaScript', 'localStorage', 'Markdown', 'CSS Grid'],
      liveUrl: 'https://cardnalrg.com/apps/retro/',
      repoUrl: 'https://github.com/obisopulu/cardnal-rg',
      status: 'LIVE',
      icon: 'assets/icons/retro-icon.svg'
    },
    {
      id: 'mockup',
      catalog: 'PR10',
      name: 'MOCKUP',
      category: 'devtools',
      type: 'API MOCKING WORKBENCH',
      year: '2026',
      role: 'Creator & Engineer',
      tagline: 'Paste any JSON payload and immediately get a live fetch()-ready REST endpoint.',
      summary:
        'Rapid frontend prototyping utility that turns pasted JSON schemas into live, CORS-friendly HTTP endpoints backed by Firebase Realtime Database — letting frontend engineers develop before backend APIs are deployed.',
      highlights: [
        'Validates JSON payloads in real time and provisions shareable REST URLs in a single click.',
        'Powered by Firebase Realtime Database with clean JSON serialization and instant latency.',
        'Streamlines parallel frontend/backend development workflows without local mock servers.'
      ],
      tech: ['Firebase RTDB', 'REST APIs', 'JavaScript', 'JSON'],
      liveUrl: 'https://cardnalrg.com/apps/mockup/',
      repoUrl: 'https://github.com/obisopulu/cardnal-rg',
      status: 'LIVE',
      icon: 'assets/icons/mockup-icon.svg'
    },
    {
      id: 'lumen',
      catalog: 'PR11',
      name: 'LUMEN',
      category: 'devtools',
      type: 'DOCS SITE GENERATOR',
      year: '2026',
      role: 'Creator & Engineer',
      tagline: 'Zero-config Markdown-to-Documentation site generator running entirely in the browser.',
      summary:
        'Drop any .md file to instantly compile a structured, styled documentation page complete with auto-generated sidebar navigation, anchor links, and syntax-highlighted code blocks.',
      highlights: [
        'Parses Markdown ASTs on the fly using Marked.js and extracts heading trees into interactive sidebar navigation.',
        'Integrates Prism.js syntax highlighting with clean typographic hierarchy for technical specs.',
        'Zero build step or CLI installation required.'
      ],
      tech: ['JavaScript', 'Marked.js', 'Prism.js', 'HTML/CSS'],
      liveUrl: 'https://cardnalrg.com/apps/lumen/',
      repoUrl: 'https://github.com/obisopulu/cardnal-rg',
      status: 'LIVE',
      icon: 'assets/icons/lumen-icon.svg'
    },
    {
      id: 'cardnal-suite',
      catalog: 'PR12',
      name: 'CARDNAL RG STUDIO (76+ TOOLS)',
      category: 'systems',
      type: 'PRODUCT CATALOG & ARCHITECTURE',
      year: '2026',
      role: 'Creator & Sole Engineer',
      tagline: '76+ live browser-native apps spanning Image, Video, Audio, PDF, and Developer studios.',
      summary:
        'Designed, built, and shipped a 76-product catalog of privacy-first, client-side web applications — proving sustained shipping velocity, shared design-system discipline, and deep browser API mastery.',
      highlights: [
        'Shipped 76+ production tools across 9 categories (Websites, Games, Productivity, Dev, Design, Image, Video, Audio, PDF).',
        'Built shared zero-dependency design tokens, client-side processing engines (Canvas, LAME MP3, pdf-lib, GIF89a LZW), and automated sitemap/SEO pipelines.',
        '100% client-side execution keeps infrastructure costs near zero while preserving user privacy.'
      ],
      tech: ['Vanilla JS', 'WebAssembly', 'WebCodecs', 'Canvas', 'pdf-lib', 'Firebase'],
      liveUrl: 'https://cardnalrg.com/',
      repoUrl: 'https://github.com/obisopulu/cardnal-rg',
      status: '76 LIVE DROPS',
      icon: 'assets/icons/logo.svg'
    }
  ],

  /* ── FULL SUITE SUMMARY (Links out to cardnalrg.com) ── */
  suiteOverview: {
    totalDrops: 76,
    studioUrl: 'https://cardnalrg.com/',
    headline: 'Explore the Full 76+ Product Archive',
    description:
      'Beyond the 12 flagship case studies above, I maintain a living catalog of 76+ live client-side apps on cardnalrg.com — spanning WebAssembly video transcoders, LAME MP3 audio encoders, lossless PDF utilities, image studios, and developer tools.',
    categories: [
      { name: 'Image Studio',       count: '17 Tools' },
      { name: 'Video & GIF Studio', count: '16 Tools' },
      { name: 'Dev & Utility',      count: '16 Tools' },
      { name: 'Productivity',       count: '08 Tools' },
      { name: 'Design & Text',      count: '07 Tools' },
      { name: 'Web & Games',        count: '05 Products' },
      { name: 'Audio & PDF',        count: '07 Tools' }
    ]
  },

  /* ── PROFESSIONAL EXPERIENCE (Directly from CV) ── */
  experience: [
    {
      period: 'FEB 2025 — OCT 2026',
      role: 'Full-Stack Developer',
      company: 'Beds24 GmbH (Visit Group)',
      location: 'Berlin, Germany',
      summary:
        'Full-stack engineering on a high-volume hospitality SaaS platform — spanning UI design systems, bi-directional OTA API integrations, database optimization, and AI-native engineering workflows.',
      bullets: [
        'Built a reusable front-end design system library using PHP, CSS/Bootstrap, and JavaScript to standardize UI components across the SaaS platform.',
        'Engineered internal administrative and diagnostics tooling to accelerate support workflows and streamline issue resolution for customer support teams.',
        'Implemented and maintained bi-directional OTA (Online Travel Agency) API integrations, ensuring reliable synchronization of booking availability, rates, and guest data.',
        'Maintained core SaaS platform stability by diagnosing production bottlenecks, resolving critical customer-facing bugs, and optimizing legacy PHP/MySQL queries.',
        'Executed comprehensive UI reskin projects to modernize interface aesthetics, accessibility, and cross-device responsiveness.',
        'Integrated multi-agent AI development workflows into daily engineering routines to accelerate automated testing, code review coverage, and refactoring.'
      ],
      tech: ['PHP', 'MySQL', 'JavaScript', 'CSS / Bootstrap', 'OTA REST APIs', 'Design Systems', 'AI Workflows']
    },
    {
      period: 'SEPT 2024 — NOV 2024',
      role: 'Front-End Developer',
      company: 'VBS Digital GmbH (Rueckwand24)',
      location: 'Wiesbaden, Germany',
      summary:
        'Modernized high-conversion e-commerce storefronts with Vue.js, Node.js, and Shopify Liquid while mentoring junior developers.',
      bullets: [
        'Developed modern, pixel-perfect UIs using HTML5, CSS3, JavaScript, Vue.js, Node.js, and Shopify Liquid for seamless e-commerce integration.',
        'Ensured code quality through automated testing, structured code reviews, and pair programming across cross-browser environments.',
        'Identified frontend performance optimization opportunities and enhanced UX across devices, screen sizes, and browsers.',
        'Mentored junior developers, promoting engineering best practices and customer-focused frontend solutions.'
      ],
      tech: ['Vue.js', 'Node.js', 'JavaScript', 'Shopify Liquid', 'HTML5', 'CSS3']
    },
    {
      period: 'FEB 2022 — DEC 2023',
      role: 'Software Developer',
      company: 'Nicolas Welitzki IT-Consulting',
      location: 'Berlin, Germany',
      summary:
        'Full-stack web, desktop (Electron.js), and WordPress/WooCommerce engineering with TDD, Storybook, and CI/CD automation.',
      bullets: [
        'Designed and developed a customer centre frontend and responsive company landing pages, enhancing accessibility, UX, cookie consent, and lead flows.',
        'Engineered a full-stack cross-platform desktop application in Electron.js for automated certificate generation, significantly improving processing speed.',
        'Applied test-driven development (TDD) with Jest, React Testing Library, Playwright, and Cypress to ship features incrementally with high reliability.',
        'Created a custom WordPress donation barometer plugin and built a responsive WooCommerce e-commerce storefront.'
      ],
      tech: ['TypeScript', 'React.js', 'NestJS', 'Express.js', 'Electron.js', 'PHP / WordPress', 'Storybook', 'Playwright', 'Docker', 'AWS', 'GitHub Actions']
    },
    {
      period: 'AUG 2021 — DEC 2023',
      role: 'Software Developer & Research Assistant',
      company: 'Technische Universität Chemnitz',
      location: 'Chemnitz, Germany',
      summary:
        'Applied research engineering in Web of Things (WoT) management and interactive frontends for AI-powered virtual tutoring agents.',
      bullets: [
        'Developed a web application to manage Web of Things (WoT) devices during internship, enhancing IoT interaction via intuitive UI and efficient backend communication.',
        'Led frontend development for AI-powered agents in a virtual tutoring system for M.Sc. thesis, crafting a responsive interactive interface across devices.'
      ],
      tech: ['Python', 'JavaScript', 'HTML5', 'CSS3', 'AJAX', 'Ontospy', 'Blender 3D', 'GitLab', 'Figma']
    },
    {
      period: 'AUG 2014 — JULY 2021',
      role: 'Web Developer, SEO & Graphics Designer',
      company: 'HWP Labs',
      location: 'Asaba, Nigeria',
      bullets: [
        'Implemented mobile-first responsive web applications using HTML, CSS, and JavaScript across desktop and mobile viewports.',
        'Led PHP and SQL backend development to power server-side workflows and integrate cleanly with frontend interfaces.',
        'Managed ongoing performance optimization, security updates, SEO, and visual digital campaigns.'
      ],
      tech: ['PHP', 'SQL', 'HTML', 'CSS', 'JavaScript', 'AJAX', 'Blender 3D']
    },
    {
      period: 'SEP 2015 — OCT 2018',
      role: 'Game Developer',
      company: 'Dusts Interactive',
      location: 'Asaba, Nigeria',
      bullets: [
        'Led game-level design initiatives focused on balanced gameplay mechanics and immersive player interaction.',
        'Executed detailed 3D modeling and animation in Blender 3D alongside Unity 3D / C# gameplay development.'
      ],
      tech: ['Unity 3D', 'C#', 'Blender 3D']
    },
    {
      period: 'AUG 2015 — DEC 2018',
      role: 'Web Developer, SEO & Graphics Designer',
      company: 'GreenboxNigeria',
      location: 'Asaba, Nigeria',
      bullets: [
        'Designed and implemented mobile-first responsive web applications powered by PHP and MySQL.',
        'Built and refined music classification, rating, and review features to grow user engagement.'
      ],
      tech: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS', 'AJAX', 'Blender 3D']
    },
    {
      period: 'MAR 2016 — JUN 2016',
      role: 'Web Developer, Graphics Designer & 3D Animator',
      company: 'Alex and Forbes',
      location: 'Lagos, Nigeria',
      bullets: [
        'Created 3D models and animations in Blender 3D while maintaining company websites and digital/print brand assets.'
      ],
      tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'SQL', 'Blender 3D']
    }
  ],

  /* ── EDUCATION (Directly from CV) ── */
  education: [
    {
      period: 'OCT 2018 — SEPT 2023',
      degree: 'M.Sc. Automotive Software Engineering',
      institution: 'Technische Universität Chemnitz · Chemnitz, Germany',
      details:
        'Master\'s thesis focused on frontend engineering for AI-powered agents in a virtual tutoring system, alongside Web of Things (WoT) IoT research.'
    },
    {
      period: 'OCT 2010 — SEPT 2014',
      degree: 'B.Sc. Computer Science',
      institution: 'Benson Idahosa University · Benin-City, Nigeria',
      details:
        'Core foundations in algorithms, software engineering, databases, and computer systems.'
    }
  ],

  /* ── CERTIFICATIONS & LANGUAGES ── */
  certifications: [
    {
      title: 'Python and Django Full Stack Web Developer Bootcamp',
      year: '2022'
    }
  ],

  languages: [
    { name: 'English', level: 'Fluent' },
    { name: 'Deutsch', level: 'B1' }
  ],

  /* ── CORE TECHNICAL CAPABILITIES (Directly from CV) ── */
  capabilities: [
    {
      group: 'Front-End',
      items: ['TypeScript', 'JavaScript (ES6+)', 'Vue.js', 'Nuxt.js', 'React.js', 'React Native', 'HTML5', 'CSS3 / SCSS', 'Tailwind CSS', 'Bootstrap', 'Storybook', 'PWA', 'Electron.js']
    },
    {
      group: 'Back-End & Databases',
      items: ['PHP', 'Node.js', 'Express.js', 'NestJS', 'Python (Flask)', 'Java (Spring Boot)', 'REST APIs', 'GraphQL', 'MySQL', 'PostgreSQL', 'MongoDB']
    },
    {
      group: 'DevOps, Testing & AI',
      items: ['Docker', 'CI/CD', 'GitHub Actions', 'NGINX', 'Linux', 'AWS', 'Vercel', 'Jest', 'Playwright', 'Cypress', 'TDD', 'Multi-Agent AI Workflows']
    },
    {
      group: 'E-Commerce, 3D & Games',
      items: ['Shopify (Liquid)', 'WordPress', 'WooCommerce', 'Unity 3D', 'C#', 'Blender 3D', 'WebAssembly', 'WebRTC']
    }
  ]
};

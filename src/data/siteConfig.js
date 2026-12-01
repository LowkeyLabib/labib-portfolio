export const siteConfig = {
  name: 'Labib Hasan',
  handle: 'LowkeyLabib',
  title: 'Software Developer & AI-Assisted Builder',
  education: {
    university: 'Daffodil International University',
    degree: 'BSc Software Engineering',
    expectedGraduation: 2029,
  },
  email: 'lowkeylabib@gmail.com',
  github: 'https://github.com/LowkeyLabib',
  linkedin: '', // Set to a verified LinkedIn profile URL to display the link.
  socialLinks: [], // { label: 'Platform', url: 'https://...' }
  introduction: "I'm a software engineering student building applications, interactive experiences and websites using modern tools and AI-assisted workflows.",
  about: [
    "I’m Labib Hasan, also known as LowkeyLabib. I study software engineering at Daffodil International University and enjoy taking an idea far enough that someone can actually use it.",
    "With Faiaz Ul Islam, I run ZeroGhee, an independent software development team. Our first commercial product is AnubicidePro, and I built its website on my own.",
    "I’m drawn to interactive projects where small design and engineering decisions shape how the whole thing feels. I use AI-assisted tools to explore options, prototype, and debug faster, then review and test what goes into the project.",
  ],
  technologies: ['JavaScript', 'HTML', 'CSS', 'React', 'Tailwind CSS', 'React Native', 'Expo', 'SQLite'],
  developerTools: ['Vite', 'Git', 'GitHub', 'Vercel'],
};

export const contactProfiles = [
  { label: 'GitHub', url: siteConfig.github },
  { label: 'LinkedIn', url: siteConfig.linkedin },
].filter(profile => profile.url);

export const softwareProjects = [
  {
    slug: 'psysim',
    screenshot: { src: '/projects/psysim-1.png', alt: 'PsySim practice workspace' },
    gallery: [
      { src: '/projects/psysim-2.png', alt: 'PsySim case and difficulty selection' },
      { src: '/projects/psysim-3.png', alt: 'PsySim interview with a simulated patient' },
    ],
    name: 'PsySim',
    category: 'Clinical Education',
    description: 'AI-powered psychiatric patient simulation for practicing clinical interviews and diagnostic reasoning.',
    collaboration: 'Built under ZeroGhee with Faiaz Ul Islam.',
    role: 'Frontend, UI/UX, Integration',
    overview: 'PsySim gives learners a simulated patient to interview and use as a basis for practicing diagnostic reasoning.',
    features: ['AI-powered psychiatric patient simulation', 'Clinical interview practice', 'Diagnostic reasoning practice'],
    techniques: ['AI simulation'],
  },
  {
    slug: 'ironclad',
    screenshot: { src: '/projects/ironclad-1.png', alt: 'IRONCLAD workout dashboard' },
    gallery: [
      { src: '/projects/ironclad-2.png', alt: 'IRONCLAD training routines and program library' },
      { src: '/projects/ironclad-3.png', alt: 'IRONCLAD workout session and set logging' },
    ],
    name: 'IRONCLAD',
    category: 'Fitness App',
    description: 'Android fitness tracking with preset and custom workout routines, weight logging, rest timers, and progress tracking.',
    overview: 'IRONCLAD brings workout planning, session logging, and progress history together in an Android training app.',
    role: 'App development',
    features: ['Preset and custom routines', 'Workout and weight logging', 'Rest timers', 'Progress history'],
    technologies: ['Android', 'React Native', 'Expo', 'SQLite'],
    links: [{ label: 'GitHub', href: 'https://github.com/LowkeyLabib/IRONCLAD' }],
  },
  {
    slug: 'lovegarden',
    year: '2026',
    screenshot: { src: '/projects/lovegarden-1.png', alt: 'LoveGarden isometric pixel-art garden in daylight, with blooming flowers, heart decorations, a pond and a cottage' },
    gallery: [
      { src: '/projects/lovegarden-2.png', alt: 'LoveGarden garden at night, lit by glowing lanterns' },
      { src: '/projects/lovegarden-3.png', alt: 'LoveGarden decoration store with items priced in LovePoints' },
    ],
    name: 'LoveGarden',
    category: 'Interactive Game',
    description: 'A cozy isometric pixel-art garden game for two, where memories are planted as flowers, with a live day/night clock, a decoration and fashion economy, and an original soundtrack.',
    overview: 'LoveGarden is a shared little world for two players. Each flower holds a note, a song or a photograph, and it blooms once it has been watered and had enough sunshine. Opened blooms and hidden gifts earn LovePoints, which buy decorations for the garden and outfits for its characters. Guests can explore the scenery in a read-only view, while the memories stay private to the two gardeners.',
    objective: 'Build a small, calm game that feels alive whenever it is opened, while keeping private memories private.',
    approach: 'The world is rendered with Phaser 3 inside a React and TypeScript app, after a migration from an earlier renderer. Supabase handles sign-in, data and live updates, and the guest preview only allows read requests to public tables. The pixel art, character animation and 17-track soundtrack are all original, and the game installs on phones as a PWA.',
    features: [
      'Plant memories as flowers: a note, a Spotify song or a photograph',
      'A shared garden clock where one in-game day lasts 20 real minutes, with day and night lighting',
      'Watering and growth: flowers bloom after five minutes of sunshine',
      'Hidden gifts and a LovePoints economy',
      'A decoration store and a fashion boutique with a shared wardrobe',
      'Animated characters and a pet cat that wander and interact on their own',
      'Rain Mode, Rainbow Mode and wishes on a shooting star',
      'Original soundtrack with music that follows the garden clock, plus sound effects',
      'Installable PWA with a read-only guest preview',
    ],
    outcome: 'In active development. The latest update, in November 2026, added a cinematic Rain Mode.',
    technologies: ['React', 'TypeScript', 'Phaser 3', 'Supabase', 'PWA'],
  },
  {
    slug: 'anubicidepro',
    year: '2026',
    screenshot: { src: '/projects/anubicidepro-1.webp', alt: 'AnubicidePro session dashboard: PokeNexus Godot connected, 412 encounters, 398 wins, 2 hours 41 minutes run time and a live activity log' },
    gallery: [
      { src: '/projects/anubicidepro-2.webp', alt: 'AnubicidePro Battle Tower Beta: the visual arena, battle session stats and two squads with items, abilities and moves' },
      { src: '/projects/anubicidepro-3.webp', alt: 'AnubicidePro in Compact mode with the session counters and activity log' },
    ],
    name: 'AnubicidePro',
    category: 'Commercial Desktop Software',
    description: 'A Windows automation suite for the game PokeNexus with a hybrid battle AI, rule-based catching, shiny hunting, fishing, healing, and auto reconnect.',
    collaboration: 'The first commercial product of ZeroGhee, my independent software development team with Faiaz Ul Islam.',
    role: 'Co-developer at ZeroGhee. I also designed and built the product website on my own.',
    overview: 'AnubicidePro plays PokeNexus on Windows while the player is away. It works only from the screen: it reads the game window and presses keys like a person would, without injecting code or touching game memory. It supports both the new Godot client and the original Unity client, and it succeeds Anubicide, the earlier desktop tool I built on my own.',
    objective: 'Turn a solo automation tool into a paid product that can handle long, unattended sessions and that people can trust enough to subscribe to.',
    approach: 'A hybrid battle AI reads species, HP bars and moves off the screen, then picks each move with a full type chart, a damage calculator and a two-turn lookahead. Every part can be switched on or off. The app opens in a compact window that sits beside the game, expands into a full dashboard, and updates itself from inside the app.',
    features: [
      'Hybrid battle AI with a type chart, damage calculator and two-turn lookahead, plus a simpler Fast Rule mode',
      'Per-species encounter rules: Catch, Run, AI, move 1–4 or Pause, with ball limits and EV targets',
      'Shiny, elite, legendary and rare Pokémon detection',
      'Fishing and mining modes (Beta)',
      'Healing, revives, login and automatic reconnect',
      'Battle Tower (Beta) with Team Studio, a Smart Builder and 20-battle simulations',
      'Stop timer, scheduled breaks, global hotkeys and Discord alerts',
      'Compact and full dashboard views, a built-in guide and one-click in-app updates',
    ],
    outcome: 'Launched on 28 November 2026 and shipped 12 releases in its first days, reaching v1.1.1. It is sold as a subscription from $4.67 a month, with a 1-day free trial for new users.',
    technologies: ['Windows desktop', 'Computer vision', 'Tesseract OCR', 'Microsoft Edge WebView2'],
    links: [
      { label: 'Website', href: 'https://anubicide.xyz/' },
      { label: 'Download', href: 'https://github.com/LowkeyLabib/AnubicidePro-Releases/releases/latest' },
    ],
  },
];

export const projects = [
  {
    slug: 'anubicide-website', name: 'Anubicide.xyz', category: 'Product Website', year: '2026', isConcept: false,
    screenshot: { src: '/projects/anubicide-web-1.png', alt: 'anubicide.xyz homepage hero: The PokeNexus bot that grinds while you are away' },
    gallery: [
      { src: '/projects/anubicide-web-2.png', alt: 'anubicide.xyz features section with a live session counter and activity log' },
      { src: '/projects/anubicide-web-3.png', alt: 'anubicide.xyz pricing section with the free trial banner and four plans' },
    ],
    showcaseDescription: 'The official website for AnubicidePro, designed and built single-handedly.',
    liveUrl: 'https://anubicide.xyz/', repositoryUrl: '',
    description: 'The live product website for AnubicidePro, ZeroGhee’s first commercial product. I designed and built it on my own: a dark, product-led site with a feature tour, a client comparison, release notes, pricing, an FAQ, a setup guide and dedicated landing pages.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Cloudflare'],
    role: 'Solo project: design, frontend development, SEO and deployment',
    objective: 'Give a new commercial desktop product a credible home that explains what it does, answers buyers’ questions, and takes visitors from their first visit to a download or a free trial.',
    approach: 'Real interface screenshots lead the page, set in the app’s own charcoal-and-crimson palette. The site is static HTML and CSS. A tiny script adds only the mobile menu and copy-to-clipboard, so every page still works without JavaScript. Responsive AVIF and WebP images keep it fast, and a strict Content Security Policy keeps it locked down.',
    features: ['Feature tour built around real app screenshots', 'Godot vs. original client comparison table', 'Pricing plans and a free-trial flow', 'Setup guide, changelog and FAQ', 'SEO landing pages, a sitemap and structured data', 'Responsive AVIF/WebP images and a strict Content Security Policy'],
    outcome: 'Live at anubicide.xyz as the official home of AnubicidePro. It serves the downloads, pricing, setup guide and release notes for every update.',
  },
  {
    slug: 'noir', isConcept: true, number: '01', name: 'NOIR', category: 'Fashion Ecommerce', year: '2026',
    screenshot: { src: '/projects/noir-1.png', alt: 'NOIR streetwear storefront homepage' },
    gallery: [
      { src: '/projects/noir-2.png', alt: 'NOIR new arrivals product grid' },
      { src: '/projects/noir-3.png', alt: 'NOIR Essential Oversized Tee product details' },
    ],
    showcaseDescription: 'A modern ecommerce concept for a streetwear brand.',
    liveUrl: 'https://noir-ecommerce-showcase.vercel.app/', repositoryUrl: '',
    description: 'A premium streetwear ecommerce concept featuring bold editorial design, interactive product discovery, product variants, collection filtering, wishlist functionality, and a persistent shopping cart.',
    technologies: ['React', 'Vite', 'Tailwind CSS'],
    desktopImage: '/projects/noir-desktop.webp', mobileImage: '/projects/noir-mobile.webp',
    objective: 'Give a streetwear storefront a confident editorial identity while keeping product discovery and shopping decisions clear.',
    approach: 'Bold typography, a restrained palette, and a collection-led hierarchy put the clothing first. Product controls support exploration without competing with the visual identity.',
    features: ['Interactive product discovery', 'Product variants', 'Collection filtering', 'Wishlist functionality', 'Persistent shopping cart'],
    outcome: 'A completed, publicly deployed independent fashion ecommerce concept that brings editorial presentation and an interactive shopping interface together.',
  },
  {
    slug: 'aura', isConcept: true, number: '02', name: 'AURA', category: 'Beauty Ecommerce', year: '2026',
    screenshot: { src: '/projects/aura-1.png', alt: 'AURA skincare storefront homepage' },
    gallery: [
      { src: '/projects/aura-2.png', alt: 'AURA cleanser collection and filters' },
      { src: '/projects/aura-3.png', alt: 'AURA shopping bag and order summary' },
    ],
    showcaseDescription: 'A minimal skincare brand concept with a product-led storefront.',
    liveUrl: 'https://aura-skincare-showcase.vercel.app/', repositoryUrl: '',
    description: 'An elegant skincare ecommerce concept with refined visual merchandising, product categories, search, filtering, sorting, variants, wishlist, and persistent cart functionality.',
    technologies: ['React', 'Vite', 'Tailwind CSS'],
    desktopImage: '/projects/aura-desktop.webp', mobileImage: '/projects/aura-mobile.webp',
    objective: 'Create a calm, considered skincare shopping experience with clear paths from browsing to product selection.',
    approach: 'Refined product presentation and a gentle visual rhythm give the catalog room to breathe. Search, categories, and filtering help visitors navigate the collection.',
    features: ['Product categories and search', 'Filtering and sorting', 'Product variants', 'Wishlist functionality', 'Persistent shopping cart'],
    outcome: 'A completed, publicly deployed independent beauty ecommerce concept pairing refined visual merchandising with practical shopping features.',
  },
  {
    slug: 'framework', isConcept: true, number: '03', name: 'FRAMEWORK', category: 'Creative Studio Website', year: '2026',
    screenshot: { src: '/projects/framework-1.png', alt: 'FRAMEWORK creative studio homepage' },
    gallery: [
      { src: '/projects/framework-2.png', alt: 'FRAMEWORK studio inquiry form' },
      { src: '/projects/framework-3.png', alt: 'FRAMEWORK film and production services' },
    ],
    showcaseDescription: 'A creative agency concept with an editorial approach to showcasing studio work.',
    liveUrl: 'https://framework-creative-studio.vercel.app/', repositoryUrl: '',
    description: 'A cinematic creative agency concept showcasing brand strategy, creative direction, film production, photography, and campaign services through editorial layouts and dynamic case studies.',
    technologies: ['React', 'Vite', 'Tailwind CSS'],
    desktopImage: '/projects/framework-desktop.webp', mobileImage: '/projects/framework-mobile.webp',
    objective: 'Give a multidisciplinary creative studio a distinctive presence that makes its work and services easy to explore.',
    approach: 'Cinematic pacing, oversized type, and editorial compositions establish the visual direction. Dynamic case studies connect the studio’s creative disciplines to its work.',
    features: ['Editorial layouts', 'Dynamic case studies', 'Brand strategy presentation', 'Creative direction and campaign services', 'Film production and photography presentation'],
    outcome: 'A completed, publicly deployed independent creative agency concept with an editorial presentation of work, services, and creative direction.',
  },
];

export const allProjects = [
  ...softwareProjects.map(project => ({ ...project, group: 'software' })),
  ...projects.map(project => ({
    ...project,
    group: 'web',
    overview: project.description,
    role: project.role ?? 'Web design and frontend development',
    links: [{ label: project.isConcept ? 'Live Demo' : 'Visit website', href: project.liveUrl }],
  })),
];

export const projectPath = project => `/work/${project.slug}`;

export const services = [
  { title: 'Ecommerce Experiences', preview: 'Ecommerce Website Design', text: 'Custom storefront interfaces, product presentation, responsive shopping journeys, and ecommerce frontend development.', detail: 'From the first collection view to the product details, every screen should feel like part of the same brand.' },
  { title: 'Business & Brand Websites', preview: 'Business & Brand Websites', text: 'Modern websites that communicate brand identity and services.', detail: 'A clear structure, expressive design, and thoughtful calls to action help visitors understand what you do.' },
  { title: 'Creative Portfolios', preview: 'Creative Portfolio Websites', text: 'Distinctive portfolios for artists, photographers, studios, and independent professionals.', detail: 'A considered setting for your work, with editorial layouts that let your creative point of view come through.' },
  { title: 'Frontend Development & Redesign', preview: 'Frontend Development & Redesign', text: 'Improving websites through modern layouts, usability, responsiveness, and polished interactions.', detail: 'Bring a new design to life or give an existing interface a clearer, more cohesive experience across screen sizes.' },
];

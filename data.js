/* Content data: projects and skills. Edit freely. */

/* Hero photos: wide for desktop, square for phones. Set both to null to fall back to the sketch. */
export const HERO_IMAGE = { desktop: 'assets/hero.jpg', mobile: 'assets/hero-mobile.jpg' };

export const PROJECTS = [
  {
    id: 'privchat',
    tag: 'Secure messaging',
    title: 'PrivChat',
    short: 'End-to-end encrypted chat where nothing is ever stored on the server.',
    long: [
      'Built an end-to-end encrypted chat platform using secure coding practices from day one.',
      'Designed an architecture where chat logs are never written to the server database, so privacy is guaranteed by structure rather than policy.',
      'Handled key exchange, session security and a clean real-time interface.',
    ],
    stack: ['Node.js', 'React', 'E2E encryption', 'WebSockets'],
    mediaClass: 'card__media--a',
    media: `<div class="mock mock--chat">
      <span class="bubble bubble--in">Keys exchanged. 🔒</span>
      <span class="bubble bubble--out">Nothing touches the server.</span>
      <span class="bubble bubble--in">End-to-end, always.</span></div>`,
  },
  {
    id: 'localpass',
    tag: 'Offline security',
    title: 'LocalPass',
    short: 'A fully offline password manager with strong encryption and autofill.',
    long: [
      'Created a secure password manager that operates entirely without internet access.',
      'Integrated high encryption standards so credentials never leave the device in readable form.',
      'Added browser autofill so security never costs convenience.',
    ],
    stack: ['Encryption', 'Browser autofill', 'Local storage'],
    mediaClass: 'card__media--b',
    media: `<div class="mock mock--lock"><span class="lock__shackle"></span><span class="lock__body"><i></i></span></div>`,
  },
  {
    id: 'hackbox',
    tag: 'AI × Security',
    title: 'AI Powered HackBox',
    short: 'An AI pentesting assistant that automates recon, enumeration and reporting.',
    long: [
      'Built an AI-driven pentesting assistant that automates reconnaissance, enumeration and report generation.',
      'Adapts in real time by analysing tool output and recommending the next step.',
      'Keeps a continuous CVE feed to map detected services to relevant vulnerabilities.',
    ],
    stack: ['Python', 'LLMs', 'CVE feeds', 'Automation'],
    mediaClass: 'card__media--d',
    media: `<div class="mock mock--terminal">
      <span><b>$</b> hackbox recon --target 10.0.0.12</span>
      <span class="t-green">✓ 3 services found · mapping CVEs</span>
      <span class="t-dim">→ next: enumerate smb (recommended)</span>
      <span class="t-cursor"></span></div>`,
  },
  {
    id: 'news',
    tag: 'AI automation',
    title: 'AI Powered News Aggregator',
    short: 'An AI reporter that summarises the news and delivers it to Telegram and Discord.',
    long: [
      'Engineered an AI-powered news reporter that aggregates stories from multiple sources.',
      'Summarises each story with a language model so updates are quick to read.',
      'Automated delivery through Telegram and Discord integrations.',
    ],
    stack: ['Python', 'LLM summarisation', 'Telegram API', 'Discord API'],
    mediaClass: 'card__media--c',
    media: `<div class="mock mock--browser"><div class="mock__bar"><i></i><i></i><i></i></div>
      <div class="mock__body"><div class="mock__hero mock__hero--green"></div>
      <div class="mock__row"><span></span><span></span><span></span></div></div></div>`,
  },
  {
    id: 'jntuh',
    tag: 'Distributed systems',
    title: 'JNTUH Academic Results Portal',
    short: 'A secure, distributed portal for fast student login and private result access.',
    long: [
      'Developed a secure, distributed system enabling fast student login and result access.',
      'Designed a robust backend for efficient and private retrieval of results from the database.',
      'Built to stay responsive under the load of results day.',
    ],
    stack: ['Node.js', 'SQL', 'Authentication', 'Distributed backend'],
    mediaClass: 'card__media--e',
    media: `<div class="mock mock--chart mock--chart-warm">
      <i style="--h:45%"></i><i style="--h:70%"></i><i style="--h:58%"></i><i style="--h:92%"></i><i style="--h:66%"></i><i style="--h:80%"></i></div>`,
  },
];

/* Skill layers, listed top (outermost) to bottom (base). Each becomes a plate in the exploded stack. */
export const LAYERS = [
  {
    id: 'security', name: 'Security', color: '#ff3b30', kind: 'shield',
    tagline: 'Wraps every layer.',
    text: 'Threat modelling, secure coding and hardening from the first commit. Privacy is designed in, never bolted on.',
    skills: ['Secure coding', 'Ethical hacking', 'Linux administration', 'Networking', 'Risk management'],
  },
  {
    id: 'interface', name: 'Interface', color: '#0071e3', kind: 'ui',
    tagline: 'What people touch.',
    text: 'Fast, accessible interfaces that explain themselves, built on the MERN stack.',
    skills: ['React', 'JavaScript', 'HTML', 'CSS', 'MERN Stack'],
  },
  {
    id: 'ai', name: 'AI & LLMs', color: '#af52de', kind: 'ai',
    tagline: 'The thinking part.',
    text: 'Transformer models end to end: curating data, fine-tuning, aligning with human and verifiable rewards, and benchmarking what comes out.',
    skills: ['LLMs', 'Transformers', 'Fine-tuning', 'SFT', 'RLHF', 'RLVR', 'Data curation', 'Evaluation & benchmarking', 'Prompt engineering'],
  },
  {
    id: 'automation', name: 'Automation', color: '#30b0c7', kind: 'auto',
    tagline: 'Keeps everything honest.',
    text: 'Python scripting, test automation and load testing so releases are measured, not guessed.',
    skills: ['Python', 'Selenium', 'JMeter', 'Scripting', 'CI checks'],
  },
  {
    id: 'backend', name: 'Backend', color: '#ff9500', kind: 'api',
    tagline: 'Where the logic lives.',
    text: 'APIs, authentication and workflows built to be quick and predictable under load.',
    skills: ['Node.js', 'Express', 'REST APIs', 'Authentication'],
  },
  {
    id: 'data', name: 'Data', color: '#5856d6', kind: 'db',
    tagline: 'The source of truth.',
    text: 'Relational schemas, query tuning and database workflows that stay private and fast.',
    skills: ['SQL', 'MySQL', 'Database management', 'Query optimisation'],
  },
  {
    id: 'cloud', name: 'Cloud & delivery', color: '#34c759', kind: 'cloud',
    tagline: 'The ground it runs on.',
    text: 'Shipping, versioning and collaborating with modern tooling.',
    skills: ['AWS', 'GitHub', 'Salesforce CRM', 'Excel'],
  },
];

export const CERTS = ['Zscaler', 'IBM AI', 'Wipro Database Solutions', 'Salesforce CRM', 'Redbee Certified Ethical Hacker', 'Cisco Certified Ethical Hacker'];

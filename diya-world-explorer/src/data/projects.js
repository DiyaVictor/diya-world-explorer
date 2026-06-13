// Flagship "expeditions" (New York) and experimental "field logs" (Savanna).
export const flagshipProjects = [
  {
    code: 'EXPEDITION 01 · JUN 2026', status: 'DEPLOYED', title: 'Agentic Discharge Summary Generator',
    desc: 'An agentic AI pipeline that auto-generates structured hospital discharge summaries using LLM prompt engineering and RAG — significantly cutting clinical documentation time.',
    tags: ['Python', 'LLMs', 'RAG', 'LangChain', 'GenAI'],
    metrics: [{ v: 'Agentic', k: 'Pipeline' }, { v: 'RAG', k: 'Grounded' }],
    arch: `EHR notes ─▶ ingest ─▶ chunk + embed ─▶ vector store
        │
agent loop ◀─ retrieve ◀──────┘
        │
prompt-engineered LLM ─▶ structured summary ─▶ clinician review`,
    links: [{ label: 'GITHUB ↗', url: 'https://github.com/DiyaVictor' }],
  },
  {
    code: 'EXPEDITION 02 · MAY 2025', status: 'LIVE', title: 'CodeChoreo',
    desc: 'A real-time collaborative IDE with WebSocket session rooms, multi-user sync, AI code suggestions, live execution, and ZIP export.',
    tags: ['React', 'TypeScript', 'Node.js', 'Socket.io', 'Monaco'],
    metrics: [{ v: '99', suffix: '%', count: 99, k: 'Uptime' }, { v: '<100', prefix: '<', count: 100, suffix: 'ms', k: 'Latency' }],
    arch: `Monaco editor ⇄ Socket.io rooms ⇄ Node server
   │                              │
AI suggestions (LLM)        live exec sandbox
   └────────── multi-user sync ───┴─▶ ZIP export`,
    links: [
      { label: 'LIVE DEMO ↗', url: 'https://codechoreo.onrender.com' },
      { label: 'GITHUB ↗', url: 'https://github.com/DiyaVictor/CodeChoreo.git' },
    ],
  },
  {
    code: 'EXPEDITION 03 · APR 2026', status: 'DEPLOYED', title: 'MedCare',
    desc: 'A B2B healthcare dashboard with 8 real-time KPIs, Firebase Auth + RBAC, and PWA offline support — improving clinical data visibility.',
    tags: ['React', 'TypeScript', 'Firebase', 'Recharts', 'PWA'],
    metrics: [
      { v: '+60', prefix: '+', count: 60, suffix: '%', k: 'Visibility' },
      { v: '0', count: 0, k: 'Unauth access' },
      { v: '8', count: 8, k: 'Live KPIs' },
    ],
    arch: `Firestore ─ realtime ─▶ KPI engine ─▶ Recharts dashboard
Firebase Auth ─▶ RBAC gates ─▶ role views
service worker ─▶ PWA offline cache`,
    links: [{ label: 'GITHUB ↗', url: 'https://github.com/DiyaVictor' }],
  },
  {
    code: 'EXPEDITION 04 · DEC 2025', status: 'DEPLOYED', title: 'AI Resume Analyzer',
    desc: 'An ATS scoring engine using LLM prompt pipelines and keyword extraction — smarter screening, faster reviews.',
    tags: ['React', 'TypeScript', 'Tailwind', 'Zustand', 'LLM API'],
    metrics: [
      { v: '+85', prefix: '+', count: 85, suffix: '%', k: 'Accuracy' },
      { v: '-70', prefix: '−', count: 70, suffix: '%', k: 'Review time' },
    ],
    arch: `resume ─▶ parser ─▶ keyword extraction
                      │
            LLM prompt pipeline ─▶ ATS score + feedback
state: Zustand · UI: React + Tailwind`,
    links: [{ label: 'GITHUB ↗', url: 'https://github.com/DiyaVictor' }],
  },
];

export const fieldProjects = [
  {
    code: 'FIELD LOG 05', status: 'SHIPPED', title: 'Wanderlust Wingman',
    desc: 'An AI-driven travel planner with itinerary management, interactive maps, and real-time expense tracking.',
    tags: ['React Native', 'Firebase', 'Gemini API', 'Places API'],
    metrics: [{ v: 'AI', k: 'Itineraries' }],
    arch: `Gemini API ─▶ itinerary agent ─▶ React Native UI
Places API ─▶ maps · Firebase ─▶ sync + expenses`,
    links: [{ label: 'GITHUB ↗', url: 'https://github.com/DiyaVictor/Wanderlust-wingman.git' }],
  },
  {
    code: 'FIELD LOG 06', status: 'SHIPPED', title: 'Ratings & Review System',
    desc: 'A secure full-stack platform for user reviews and feedback with advanced authentication mechanisms.',
    tags: ['PHP', 'MySQL', 'JavaScript'],
    metrics: [{ v: '+30', prefix: '+', count: 30, suffix: '%', k: 'Engagement' }],
    arch: `client JS ─▶ PHP API ─▶ MySQL
hardened auth ─▶ session + validation layers`,
    links: [{ label: 'GITHUB ↗', url: 'https://github.com/DiyaVictor/Ratings-and-Review-System.git' }],
  },
  {
    code: 'FIELD LOG 07', status: 'SHIPPED', title: 'Sudoku Solver',
    desc: 'An optimized Python solver using advanced algorithms and efficient data structures.',
    tags: ['Python', 'Algorithms', 'DSA'],
    metrics: [{ v: '-50', prefix: '−', count: 50, suffix: '%', k: 'Solve time' }],
    arch: `board ─▶ constraint propagation ─▶ backtracking
pruned search ─▶ −50% solve time`,
    links: [{ label: 'GITHUB ↗', url: 'https://github.com/DiyaVictor' }],
  },
  {
    code: 'FIELD LOG 08', status: 'SHIPPED', title: 'IoT Smart Shoes for the Blind',
    desc: 'Smart shoes with obstacle-detection technology improving navigation for visually impaired users.',
    tags: ['Arduino', 'IoT', 'Sensors'],
    metrics: [{ v: 'Haptic', k: 'Alerts' }],
    arch: `ultrasonic sensors ─▶ Arduino ─▶ haptic feedback
obstacle < threshold ─▶ vibration alert`,
    links: [{ label: 'GITHUB ↗', url: 'https://github.com/DiyaVictor/IOTBasedSmartShoesForTheBlind.git' }],
  },
];

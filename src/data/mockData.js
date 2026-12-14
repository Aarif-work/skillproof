export const COMPANY = {
  id: 'comp-technova',
  name: 'TechNova Inc.',
  industry: 'SaaS & Cloud Infrastructure',
  plan: 'Enterprise',
  hr: {
    id: 'hr-1',
    name: 'Sarah Jenkins',
    email: 'sarah@technova.io',
    role: 'Lead Technical Recruiter',
  },
};

export const COMPANIES = [
  {
    ...COMPANY,
    hrTeam: [COMPANY.hr],
  },
];

export const INITIAL_JOBS = [
  {
    id: 'job-1',
    companyId: 'comp-technova',
    title: 'Senior Frontend Engineer (React)',
    department: 'Product Engineering',
    location: 'Remote / Hybrid',
    experience: '3–5 years',
    requiredSkills: ['React', 'TypeScript', 'Next.js', 'State Management', 'REST/GraphQL'],
    skillWeights: { React: 35, TypeScript: 25, 'Next.js': 20, Architecture: 20 },
    difficulty: 'Hard',
    status: 'Active',
    description:
      'Build high-performance web applications with React, TypeScript, and modern state management.',
    applicantsCount: 42,
    createdBy: 'Sarah Jenkins',
  },
  {
    id: 'job-2',
    companyId: 'comp-technova',
    title: 'Full-Stack Developer (Node + React)',
    department: 'Core Platform',
    location: 'San Francisco, CA',
    experience: '2–4 years',
    requiredSkills: ['React', 'Node.js', 'PostgreSQL', 'Firebase', 'Docker'],
    skillWeights: { React: 30, 'Node.js': 30, PostgreSQL: 20, Firebase: 20 },
    difficulty: 'Medium',
    status: 'Active',
    description:
      'Own end-to-end features across our React frontend and Node.js microservices.',
    applicantsCount: 31,
    createdBy: 'Sarah Jenkins',
  },
  {
    id: 'job-3',
    companyId: 'comp-technova',
    title: 'Backend Cloud Engineer',
    department: 'Infrastructure',
    location: 'Remote',
    experience: '3+ years',
    requiredSkills: ['Go', 'Kubernetes', 'AWS', 'Terraform', 'gRPC'],
    skillWeights: { Go: 30, Kubernetes: 30, AWS: 25, Terraform: 15 },
    difficulty: 'Hard',
    status: 'Active',
    description:
      'Design resilient distributed services and automate multi-region cloud deployments.',
    applicantsCount: 19,
    createdBy: 'Sarah Jenkins',
  },
];

export const INITIAL_CANDIDATES = [
  {
    id: 'cand-1',
    companyId: 'comp-technova',
    jobId: 'job-1',
    name: 'Aarav Mehta',
    email: 'aarav.mehta@gmail.com',
    avatar: 'AM',
    matchScore: 91,
    interviewScore: 88,
    recommendation: 'Shortlisted',
    status: 'Completed',
    resumeFile: 'Aarav_Mehta_Resume.pdf',
    appliedDate: '2026-12-10',
    extractedProfile: {
      skills: ['React', 'TypeScript', 'Next.js', 'Redux Toolkit', 'GraphQL', 'Tailwind CSS'],
      experience: '4 years at PixelCraft Labs (Frontend Engineer)',
      education: 'B.Tech in Computer Science, NIT Surathkal (2022)',
      projects: [
        'Real-time Collaborative Whiteboard (React + WebSockets + Canvas)',
        'E-Commerce Storefront Migration to Next.js App Router',
      ],
    },
    skillScores: [
      { skill: 'React & Hooks', score: 92 },
      { skill: 'TypeScript', score: 89 },
      { skill: 'Next.js / SSR', score: 85 },
      { skill: 'State Management', score: 86 },
    ],
    explanation:
      'Aarav demonstrated deep practical understanding of React rendering optimization and WebSocket state synchronization from his collaborative whiteboard project.',
    transcript: [
      {
        difficulty: 'Medium',
        topic: 'Project Deep-Dive: Collaborative Whiteboard',
        question:
          'In your Collaborative Whiteboard project, how did you handle high-frequency cursor updates without triggering full React tree re-renders?',
        answer:
          'We decoupled cursor state from React state by storing live coordinates in a mutable ref and rendering cursors on an overlay Canvas layer via requestAnimationFrame.',
        aiScore: 92,
      },
      {
        difficulty: 'Hard',
        topic: 'React Hooks & Concurrency',
        question:
          'When building a custom WebSocket subscription hook, how do you prevent stale closures while keeping effect dependencies minimal?',
        answer:
          'I store the latest callback in a useRef updated during render/useLayoutEffect, so the WebSocket listener registered once on mount always invokes the freshest handler.',
        aiScore: 89,
      },
    ],
  },
  {
    id: 'cand-2',
    companyId: 'comp-technova',
    jobId: 'job-1',
    name: 'Sophia Chen',
    email: 'sophia.chen@outlook.com',
    avatar: 'SC',
    matchScore: 78,
    interviewScore: 74,
    recommendation: 'Pending Review',
    status: 'Completed',
    resumeFile: 'Sophia_Chen_CV.docx',
    appliedDate: '2026-12-11',
    extractedProfile: {
      skills: ['React', 'JavaScript', 'CSS3', 'REST APIs', 'Jest'],
      experience: '2.5 years at WebWave Studio (UI Developer)',
      education: 'B.S. Software Engineering, UC Irvine (2023)',
      projects: ['SaaS Analytics Dashboard', 'Internal Component Library'],
    },
    skillScores: [
      { skill: 'React & Hooks', score: 80 },
      { skill: 'TypeScript', score: 62 },
      { skill: 'Next.js / SSR', score: 70 },
      { skill: 'State Management', score: 78 },
    ],
    explanation:
      'Sophia has solid React fundamentals and UI component experience, with room to grow in TypeScript generics and SSR.',
    transcript: [
      {
        difficulty: 'Medium',
        topic: 'Component Library',
        question: 'How did you ensure accessibility and keyboard navigation in your internal component library?',
        answer: 'We followed WAI-ARIA patterns, managed focus traps for modals, and tested with VoiceOver and axe-core.',
        aiScore: 82,
      },
    ],
  },
  {
    id: 'cand-3',
    companyId: 'comp-technova',
    jobId: 'job-2',
    name: 'Rohan Kapoor',
    email: 'rohan.kapoor@gmail.com',
    avatar: 'RK',
    matchScore: 86,
    interviewScore: 84,
    recommendation: 'Shortlisted',
    status: 'Completed',
    resumeFile: 'Rohan_Kapoor_FullStack.pdf',
    appliedDate: '2026-12-12',
    extractedProfile: {
      skills: ['React', 'Node.js', 'PostgreSQL', 'Firebase', 'Docker', 'Python'],
      experience: '3 years at FinStack (Full-Stack Engineer)',
      education: 'B.E. Information Technology, Pune University',
      projects: ['Multi-Tenant Billing Ledger (Node + PostgreSQL)', 'Real-time Notification Service'],
    },
    skillScores: [
      { skill: 'React', score: 85 },
      { skill: 'Node.js', score: 88 },
      { skill: 'PostgreSQL', score: 82 },
      { skill: 'Firebase', score: 80 },
    ],
    explanation:
      'Rohan showed strong backend database modeling and API design skills alongside solid React proficiency.',
    transcript: [],
  },
  {
    id: 'cand-4',
    companyId: 'comp-technova',
    jobId: 'job-2',
    name: 'Maya Lin',
    email: 'maya.lin@hey.com',
    avatar: 'ML',
    matchScore: 69,
    interviewScore: 64,
    recommendation: 'Needs Review',
    status: 'In Progress',
    resumeFile: 'Maya_Lin_Resume.png',
    appliedDate: '2026-12-12',
    extractedProfile: {
      skills: ['React', 'JavaScript', 'SQL', 'Express.js'],
      experience: '1.5 years at BrightApps',
      education: 'B.S. Computer Science, University of Washington',
      projects: ['Task Tracker Web App', 'SQL Query Visualizer'],
    },
    skillScores: [
      { skill: 'React', score: 72 },
      { skill: 'Node.js', score: 65 },
      { skill: 'SQL', score: 68 },
    ],
    explanation:
      'Resume extracted via OCR. Solid foundational skills; adaptive interview currently in progress.',
    transcript: [],
  },
];

export const ASSESSMENT_OVERVIEW_DATA = [
  { name: 'Excellent (85–100%)', value: 97, color: '#6366f1' },
  { name: 'Good (70–84%)', value: 75, color: '#3b82f6' },
  { name: 'Needs Improvement (<70%)', value: 38, color: '#cbd5e1' },
];

export const SKILL_PERFORMANCE_DATA = [
  { skill: 'Python', score: 86 },
  { skill: 'React', score: 89 },
  { skill: 'SQL', score: 78 },
  { skill: 'FastAPI', score: 82 },
  { skill: 'Other', score: 74 },
];

export const ADAPTIVE_QUESTIONS_BANK = [
  {
    id: 'q-1',
    difficulty: 'Medium',
    topic: 'Resume Project Deep-Dive',
    question:
      'Looking at your resume, you built a full-stack web application. Walk us through the biggest performance bottleneck you encountered and how you measured and resolved it.',
  },
  {
    id: 'q-2',
    difficulty: 'Hard',
    topic: 'Architecture & State Management',
    question:
      'If your application needs to handle 50+ concurrent real-time updates per second while keeping the UI responsive at 60fps, how would you structure data fetching, caching, and rendering?',
  },
  {
    id: 'q-3',
    difficulty: 'Easy',
    topic: 'Core Fundamentals',
    question:
      'Can you explain the difference between client-side rendering and server-side rendering, and when you would choose one over the other for a recruitment platform?',
  },
];

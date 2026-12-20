export type ProjectCategory = 'Frontend Development' | 'Full-stack Development' | 'Web Applications';

export interface ProjectOutcome {
  value: string;
  label: string;
  context: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  client: string;
  role: string;
  duration: string;
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  visualType?: 'photo' | 'specimen';
  summary: string;
  challenge: string;
  approach: string;
  outcomes: ProjectOutcome[];
  deliverables: string[];
  stack: string[];
  accentTone: string;
  liveUrl?: string;
  sourceUrl?: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
}

export interface CapabilityItem {
  number: string;
  title: string;
  description: string;
  focus: string[];
}

export interface ProofMetric {
  value: string;
  label: string;
  detail: string;
}

export const PROFILE = {
  name: 'Lamidi Fawas',
  shortRole: 'Full-stack Web Developer',
  location: 'Lagos, Nigeria',
  github: 'https://github.com/kaydev234',
  availability: 'Open to remote and part-time software development opportunities',
  heroHeadline: 'I build practical web applications that solve real problems.',
  heroLead:
    'I am a full-stack web developer focused on building responsive, user-friendly web experiences. I work across frontend interfaces, backend logic, databases, and the integration that connects them.',
};

export const PROOF_METRICS: ProofMetric[] = [
  { value: 'React', label: 'Frontend', detail: 'Interactive interfaces and reusable components' },
  { value: 'PHP', label: 'Backend', detail: 'Server-side application logic and workflows' },
  { value: 'MySQL', label: 'Databases', detail: 'Relational data modelling and queries' },
  { value: 'LASU', label: 'Education', detail: 'Computer Science Education' },
];

export const PROJECTS: Project[] = [
  {
    id: 'netstream',
    index: '01',
    title: 'NetStream',
    subtitle: 'A movie and TV streaming experience with social viewing features',
    category: 'Web Applications',
    year: '2026',
    client: 'Personal project',
    role: 'Full-stack Developer',
    duration: 'Ongoing',
    featured: true,
    summary:
      'A streaming-platform project focused on discovering and watching entertainment, with collaborative Share Play, live comments during shared sessions, and an AI-powered feature.',
    challenge:
      'Create a cohesive entertainment experience that goes beyond a static catalogue and gives users ways to enjoy content together.',
    approach:
      'Built the web experience around browsable content, account flows, shared viewing, live discussion, and an AI feature. The deployed application is available to explore.',
    outcomes: [
      { value: 'Share Play', label: 'Shared viewing', context: 'A feature for watching together' },
      { value: 'Live chat', label: 'Session interaction', context: 'Comments during Share Play sessions' },
      { value: 'AI', label: 'AI feature', context: 'An AI-powered feature within the product' },
    ],
    deliverables: ['Streaming-style web interface', 'User account experience', 'Share Play', 'Live comments', 'AI feature'],
    stack: ['React', 'JavaScript', 'Firebase', 'Vercel'],
    accentTone: 'from-indigo-100 to-slate-200 dark:from-indigo-950 dark:to-slate-900',
    liveUrl: 'https://netstream2.vercel.app/',
  },
  {
    id: 'kay-store',
    index: '02',
    title: 'KAY Store',
    subtitle: 'An e-commerce application with product and order workflows',
    category: 'Full-stack Development',
    year: '2026',
    client: 'Personal project',
    role: 'Full-stack Developer',
    duration: 'Personal project',
    summary:
      'An online store project covering product browsing, categories, search, cart and checkout flows, user accounts, and administration of products and orders.',
    challenge:
      'Connect the customer shopping experience with reliable product, user, and order data managed by the application backend.',
    approach:
      'Developed the storefront and PHP/MySQL application workflows for product management and order handling, with separate customer and administrator responsibilities.',
    outcomes: [
      { value: 'PHP', label: 'Backend', context: 'Server-side application workflows' },
      { value: 'MySQL', label: 'Data', context: 'Products, users, and order records' },
      { value: 'Bootstrap', label: 'Interface', context: 'Responsive storefront layout' },
    ],
    deliverables: ['Product catalogue', 'Category browsing and search', 'Cart and checkout flow', 'User and admin workflows', 'Order management'],
    stack: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    accentTone: 'from-amber-100 to-orange-200 dark:from-amber-950 dark:to-orange-950',
    sourceUrl: 'https://github.com/kaydev234/kayStore',
  },
  {
    id: 'restaurant-management',
    index: '03',
    title: 'Restaurant Website & Management',
    subtitle: 'A restaurant ordering experience with order tracking and admin tools',
    category: 'Full-stack Development',
    year: '2026',
    client: 'Personal project',
    role: 'Full-stack Developer',
    duration: 'Personal project',
    summary:
      'A restaurant web application with customer ordering, user accounts, an administrative dashboard, and order-status tracking.',
    challenge:
      'Provide customers with a clear ordering journey while giving administrators a way to manage incoming orders and update their progress.',
    approach:
      'Built the customer-facing website and PHP/MySQL workflows for orders, order items, users, and administrative status updates.',
    outcomes: [
      { value: 'PHP', label: 'Backend', context: 'Order and account workflows' },
      { value: 'MySQL', label: 'Database', context: 'Users, orders, and order items' },
      { value: 'Admin', label: 'Management', context: 'Order status and dashboard workflows' },
    ],
    deliverables: ['Restaurant website', 'Customer ordering flow', 'Admin dashboard', 'Order status tracking'],
    stack: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    accentTone: 'from-rose-100 to-orange-200 dark:from-rose-950 dark:to-orange-950',
    sourceUrl: 'https://github.com/kaydev234/restaurant-project',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'fpro-instructor',
    period: '23 July 2023 — 12 September 2025',
    role: 'Full-stack Web Development Instructor',
    company: 'Fpro Computer College',
    location: 'Lagos, Nigeria',
    summary:
      'Taught full-stack website development and helped learners build practical skills across frontend and backend web technologies.',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    number: '01.',
    title: 'Frontend Development',
    description:
      'Building responsive interfaces and interactive web experiences with a focus on usability, clear layouts, and maintainable components.',
    focus: ['HTML & CSS', 'JavaScript', 'React', 'Bootstrap'],
  },
  {
    number: '02.',
    title: 'Backend Development',
    description:
      'Creating application logic, handling user and order workflows, and connecting frontend experiences to server-side functionality.',
    focus: ['PHP', 'Node.js', 'REST-style application flows', 'Authentication concepts'],
  },
  {
    number: '03.',
    title: 'Databases & Integration',
    description:
      'Working with structured application data and connecting the pieces needed to deliver complete web applications.',
    focus: ['MySQL', 'Database design', 'CRUD operations', 'Frontend/backend integration'],
  },
];

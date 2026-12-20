export type ProjectCategory = 'Product Design' | 'Engineering' | 'Design Systems';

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
  name: 'Hannah Mercer',
  shortRole: 'Product Designer & Frontend Engineer',
  location: 'London, UK',
  email: 'hello@hannahmercer.design',
  availability: 'Booking select engagements for Q1 2027',
  heroHeadline: 'Building calm, durable software interfaces.',
  heroLead:
    'I partner with product teams to design complex digital tools and build the frontend systems behind them—balancing crisp visual hierarchy, accessibility, and fast engineering execution.',
  heroImage: '/src/assets/images/hero_studio_portrait_1797762968722.jpg',
  heroImageAlt: 'Hannah Mercer sketching interface wireframes at a concrete studio desk beside tall steel-framed London windows',
};

export const PROOF_METRICS: ProofMetric[] = [
  {
    value: '9+ yrs',
    label: 'Practice',
    detail: 'Shipping production web apps and systems',
  },
  {
    value: '34',
    label: 'Launches',
    detail: 'Products taken from concept to release',
  },
  {
    value: '18M+',
    label: 'Reach',
    detail: 'Monthly active users across client tools',
  },
  {
    value: '99.4%',
    label: 'Accessibility',
    detail: 'WCAG AA audit pass rate on shipped UI',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'northline-treasury',
    index: '01',
    title: 'Northline Treasury',
    subtitle: 'Multi-currency cashflow workspace for European finance teams',
    category: 'Product Design',
    year: '2026',
    client: 'Northline Financial',
    role: 'Lead Product Designer & Frontend Architect',
    duration: '18 weeks',
    featured: true,
    image: '/src/assets/images/project_northline_treasury_1797762967698.jpg',
    imageAlt: 'Matte black laptop on a limestone plinth displaying the Northline Treasury monochrome cashflow interface with cobalt blue trend lines',
    visualType: 'photo',
    summary:
      'Redesigned core liquidity forecasting, FX hedging approvals, and bank reconciliation flows for CFO teams managing balances across 14 currencies.',
    challenge:
      'Finance analysts were juggling six disconnected bank portals and exported spreadsheets every morning to verify daily cash positions, leading to costly settlement delays.',
    approach:
      'Consolidated account feeds into a single tabular ledger with instant keyboard navigation, explicit currency unit alignment, and side-by-side scenario overlays that kept audit trails visible without clutter.',
    outcomes: [
      { value: '−42%', label: 'Reconciliation time', context: 'Measured across 85 enterprise teams in 90 days' },
      { value: '3.1×', label: 'Daily active analysts', context: 'Increase in morning workflow adoption' },
      { value: '180 ms', label: 'Median table filter', context: 'Virtualized over 50k ledger entries' },
    ],
    deliverables: ['Product architecture', 'Interactive prototypes', 'Production React views', 'Data visualization rules'],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'D3 Scales', 'TanStack Table'],
    accentTone: 'from-zinc-200 to-zinc-300 dark:from-zinc-800 dark:to-zinc-900',
  },
  {
    id: 'kestrel-audio',
    index: '02',
    title: 'Kestrel Audio',
    subtitle: 'Browser-based spatial mastering suite and hardware companion',
    category: 'Engineering',
    year: '2025',
    client: 'Kestrel Acoustics',
    role: 'Creative Frontend Engineer',
    duration: '14 weeks',
    image: '/src/assets/images/project_kestrel_audio_1797762967922.jpg',
    imageAlt: 'Anodized black aluminum desktop audio controller with machined dials and OLED waveform readout on slate stone',
    visualType: 'photo',
    summary:
      'Engineered a low-latency Web Audio workstation and MIDI hardware sync companion allowing sound designers to audition spatial mixes directly in Chromium browsers.',
    challenge:
      'Translating tactile rotary hardware feel to a responsive canvas interface required steady 60fps metering and zero audio-thread stutter during live session playback.',
    approach:
      'Built custom AudioWorklet DSP nodes paired with offscreen canvas waveform rendering, WebMIDI bidirectional state sync, and full keyboard accessibility for rotary parameter adjustments.',
    outcomes: [
      { value: '4.2 ms', label: 'Control latency', context: 'Hardware dial to browser parameter update' },
      { value: '60 fps', label: 'Metering stability', context: 'Sustained across 24 simultaneous stems' },
      { value: '48k', label: 'Active studios', context: 'Registered within 6 months of launch' },
    ],
    deliverables: ['AudioWorklet DSP engine', 'WebMIDI sync layer', 'Canvas waveform renderer', 'Interface specification'],
    stack: ['TypeScript', 'Web Audio API', 'WebMIDI', 'Canvas 2D', 'Vite'],
    accentTone: 'from-zinc-300 to-zinc-400 dark:from-zinc-800 dark:to-zinc-950',
  },
  {
    id: 'veridian-grid',
    index: '03',
    title: 'Veridian Grid',
    subtitle: 'Multi-brand design system and automated token pipeline',
    category: 'Design Systems',
    year: '2025',
    client: 'Veridian Group',
    role: 'Principal Systems Designer',
    duration: '24 weeks',
    image: '/src/assets/images/project_veridian_grid_1797762968635.jpg',
    imageAlt: 'Overhead studio layout of Swiss grid paper specification cards, neutral slate and cobalt blue swatches, and a brushed aluminum ruler',
    visualType: 'photo',
    summary:
      'Unified four regional product lines under one accessible component library, Figma variable schema, and versioned CSS token compiler supporting light and dark themes.',
    challenge:
      'Fourteen engineering squads maintained divergent button, modal, and form implementations, creating inconsistent contrast failures and slow feature rollouts.',
    approach:
      'Audited 190 existing screens, trimmed redundant primitives down to 46 composable components, and automated Style Dictionary exports straight into React packages with visual regression tests.',
    outcomes: [
      { value: '−58%', label: 'UI defects', context: 'Reported accessibility and layout bugs YoY' },
      { value: '14', label: 'Product squads', context: 'Onboarded with zero breaking migrations' },
      { value: '2.4×', label: 'Shipping cadence', context: 'Median time from spec to merged PR' },
    ],
    deliverables: ['Token architecture', 'React component package', 'Accessibility spec', 'Documentation portal'],
    stack: ['Figma Variables', 'Style Dictionary', 'React', 'Radix Primitives', 'Playwright'],
    accentTone: 'from-blue-50 to-zinc-200 dark:from-zinc-800 dark:to-zinc-900',
  },
  {
    id: 'alder-health',
    index: '04',
    title: 'Alder Health',
    subtitle: 'Calm scheduling and charting interface for outpatient clinics',
    category: 'Product Design',
    year: '2024',
    client: 'Alder Clinical Partners',
    role: 'Senior Product Designer',
    duration: '12 weeks',
    image: '/src/assets/images/project_alder_health_1797762970514.jpg',
    imageAlt: 'Frameless tablet resting on a light smoked-oak table by a frosted garden window displaying a serene minimal schedule grid',
    visualType: 'photo',
    summary:
      'Reimagined daily clinic intake, room scheduling, and clinician handoff views to lower cognitive strain during back-to-back patient consultations.',
    challenge:
      'Existing EHR software crowded 14-inch clinic tablets with dense popups and ambiguous color codes, forcing nurses to double-check paper clipboards between rooms.',
    approach:
      'Conducted three weeks of shadow sessions in London and Bristol clinics, stripping non-essential chrome in favor of generous touch targets, plain-language status labels, and predictable daylight legibility.',
    outcomes: [
      { value: '−31%', label: 'Intake duration', context: 'Average check-in time per patient visit' },
      { value: '100%', label: 'Touch compliance', context: 'All primary targets ≥ 44px on clinic tablets' },
      { value: '94', label: 'Clinician SUS', context: 'Post-rollout usability score across 6 sites' },
    ],
    deliverables: ['Field research synthesis', 'Tablet UI architecture', 'Usability testing', 'Developer handoff'],
    stack: ['Figma', 'React', 'TypeScript', 'ARIA Patterns', 'Tailwind CSS'],
    accentTone: 'from-stone-200 to-zinc-200 dark:from-zinc-800 dark:to-zinc-900',
  },
  {
    id: 'fieldnote-maps',
    index: '05',
    title: 'Fieldnote Maps',
    subtitle: 'Offline-first topographic route planner for endurance runners',
    category: 'Engineering',
    year: '2024',
    client: 'Fieldnote Outdoor',
    role: 'Product Engineer',
    duration: '10 weeks',
    image: '/src/assets/images/project_fieldnote_maps_1797762968375.jpg',
    imageAlt: 'Printed topographic contour map of the Highlands on matte paper beside a titanium compass on dark slate',
    visualType: 'photo',
    summary:
      'Built a fast vector-tile cartography web app that lets trail athletes plan multi-stage routes, inspect gradient profiles, and cache offline GPX bundles for zero-signal terrain.',
    challenge:
      'Standard mapping libraries struggled with large elevation datasets on mid-range phones while draining battery during extended offline backcountry sessions.',
    approach:
      'Implemented progressive tile caching in IndexedDB, simplified Douglas-Peucker contour geometry on web workers, and designed a high-contrast sunlight theme for instant outdoor reading.',
    outcomes: [
      { value: '22 MB', label: 'Region cache', context: 'Average download for 100 km² contour pack' },
      { value: '1.1 s', label: 'Cold start', context: 'Interactive map load on throttled 3G' },
      { value: '62k', label: 'Routes exported', context: 'GPX downloads in first autumn season' },
    ],
    deliverables: ['Offline sync engine', 'Elevation profiler', 'Web worker pipeline', 'Sunlight theme'],
    stack: ['TypeScript', 'IndexedDB', 'Web Workers', 'MapLibre', 'Service Workers'],
    accentTone: 'from-zinc-200 to-stone-300 dark:from-zinc-800 dark:to-zinc-950',
  },
  {
    id: 'sable-press',
    index: '06',
    title: 'Sable Press',
    subtitle: 'Editorial publishing engine and live monograph type specimen',
    category: 'Design Systems',
    year: '2023',
    client: 'Sable Independent Books',
    role: 'Design & Engineering Lead',
    duration: '11 weeks',
    visualType: 'specimen',
    summary:
      'Created a modular digital monograph publishing platform with live typographic scale previews, footnote choreography, and print-accurate PDF proofing.',
    challenge:
      'Editors spent days emailing static layout proofs back and forth to verify baseline grids, image captions, and multi-column pull quotes across web and print editions.',
    approach:
      'Designed a structured publishing kit with CSS subgrid templates, optical margin alignment, and live dual-surface previews that synchronized web typography directly with print stylesheet tokens.',
    outcomes: [
      { value: '−65%', label: 'Proofing rounds', context: 'Editorial review cycles per monograph title' },
      { value: '28', label: 'Titles shipped', context: 'Published in the first 12 months' },
      { value: '99', label: 'Performance', context: 'Median Lighthouse score across catalog' },
    ],
    deliverables: ['Editorial grid system', 'Specimen previewer', 'Print CSS pipeline', 'CMS components'],
    stack: ['React', 'CSS Subgrid', 'MDX', 'Paged.js', 'Tailwind CSS'],
    accentTone: 'from-zinc-100 to-zinc-200 dark:from-zinc-900 dark:to-zinc-950',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'exp-1',
    period: '2023 — Present',
    role: 'Independent Principal Designer & Engineer',
    company: 'Mercer Practice',
    location: 'London',
    summary:
      'Advising fintech, audio, and clinical software teams on flagship product architecture, design systems, and production frontend engineering.',
  },
  {
    id: 'exp-2',
    period: '2020 — 2023',
    role: 'Staff Product Designer',
    company: 'Clearbank Digital',
    location: 'London',
    summary:
      'Led core treasury and payments design across 4 squads, launching the unified dark/light component library adopted by 60+ engineers.',
  },
  {
    id: 'exp-3',
    period: '2018 — 2020',
    role: 'Senior UI Engineer',
    company: 'Harbor Labs',
    location: 'Amsterdam',
    summary:
      'Architected real-time collaborative workflows and data visualization primitives for European logistics planning tools.',
  },
  {
    id: 'exp-4',
    period: '2016 — 2018',
    role: 'Product Designer',
    company: 'Fieldwork Studio',
    location: 'Edinburgh',
    summary:
      'Designed editorial websites, brand systems, and interactive exhibitions for museums, publishers, and independent cultural institutions.',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    number: '01.',
    title: 'Product & Interaction Design',
    description:
      'Structuring complex, data-rich applications into calm, legible workflows grounded in field research and disciplined visual hierarchy.',
    focus: ['Information architecture', 'Workflow simplification', 'Interactive prototyping', 'Usability testing'],
  },
  {
    number: '02.',
    title: 'Frontend Architecture',
    description:
      'Translating design intent directly into resilient, fast React and TypeScript interfaces with zero handoff loss between canvas and browser.',
    focus: ['React & TypeScript', 'Accessible UI primitives', 'Performance optimization', 'Canvas & Web Audio'],
  },
  {
    number: '03.',
    title: 'Design Systems & Tooling',
    description:
      'Building maintainable token pipelines, dual-theme foundations, and clear documentation that help growing product teams ship consistently.',
    focus: ['Figma variable architecture', 'Light & dark theme tokens', 'Component governance', 'WCAG AA audits'],
  },
];

export const TESTIMONIAL = {
  quote:
    'Hannah bridged the gap between design ambition and engineering reality faster than anyone we had hired. Our reconciliation workspace went from a patchwork of legacy tables to the primary reason enterprise prospects chose us—cutting analyst review time by 42% in the first quarter.',
  author: 'Claire Lindholm',
  role: 'VP of Product',
  company: 'Clearbank Digital',
};

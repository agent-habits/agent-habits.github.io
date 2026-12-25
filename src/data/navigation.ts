import { HABITS } from './habits';

export interface NavLink {
  label: string;
  href: string;
  number?: string;
  external?: boolean;
}

export interface NavSection {
  title: string;
  items: NavLink[];
}

export const TOP_NAV: NavLink[] = [
  { label: 'Habits', href: '/habits/' },
  { label: 'Architecture', href: '/architecture/' },
  { label: 'Governance', href: '/governance/' },
  { label: 'Ecosystem', href: '/ecosystem/' },
  { label: 'Badge', href: '/badge/' },
  { label: 'Resources', href: '/resources/' },
];

export const SIDEBAR_SECTIONS: NavSection[] = [
  {
    title: 'The Standard',
    items: [
      { label: 'Framework Overview', href: '/' },
      { label: 'The Seven Habits', href: '/habits/' },
      { label: 'Visual Architecture', href: '/architecture/' },
      { label: 'Governance Philosophy', href: '/governance/' },
    ],
  },
  {
    title: 'Articles I–VII',
    items: HABITS.map((habit) => ({
      number: habit.roman,
      label: habit.shortTitle,
      href: habit.href,
    })),
  },
  {
    title: 'Practice & Adoption',
    items: [
      { label: 'Applying in Practice', href: '/habits/habits-in-practice/' },
      { label: 'Ecosystem & Tools', href: '/ecosystem/' },
      { label: 'Self-Assessment', href: '/self-assessment/' },
      { label: 'Project Badge', href: '/badge/' },
      { label: 'Badge Usage Guidelines', href: '/badge/usage/' },
      { label: 'Curated Resources', href: '/resources/' },
    ],
  },
];

export const FOOTER_COLUMNS: NavSection[] = [
  {
    title: 'The Standard',
    items: [
      { label: 'The Seven Habits', href: '/habits/' },
      { label: 'Architecture Tour', href: '/architecture/' },
      { label: 'Governance Philosophy', href: '/governance/' },
      { label: 'Applying in Practice', href: '/habits/habits-in-practice/' },
    ],
  },
  {
    title: 'Ecosystem & Practice',
    items: [
      { label: 'Ecosystem & Tools', href: '/ecosystem/' },
      { label: 'Self-Assessment', href: '/self-assessment/' },
      { label: 'Project Badge', href: '/badge/' },
      { label: 'Curated Resources', href: '/resources/' },
    ],
  },
  {
    title: 'Project',
    items: [
      { label: 'GitHub Repository', href: 'https://github.com/agent-habits/agent-habits.github.io', external: true },
      { label: 'MIT License', href: 'https://github.com/agent-habits/agent-habits.github.io/blob/main/LICENSE', external: true },
      { label: 'Contributing', href: 'https://github.com/agent-habits/agent-habits.github.io/blob/main/CONTRIBUTING.md', external: true },
      { label: 'Inbar Rose', href: 'https://inbarrose.com', external: true },
    ],
  },
];

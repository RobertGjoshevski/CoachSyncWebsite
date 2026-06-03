export type Feature = {
  title: string;
  description: string;
  icon: string;
  accent: string;
};

export const features: Feature[] = [
  {
    title: 'AI Training Assistant',
    description:
      'Ask CoachSync AI what to focus on today, refine a planner, generate task ideas, summarize health data, plan the week, and export useful summaries.',
    icon: 'ai',
    accent: 'text-purple-accent',
  },
  {
    title: 'Planner and Tasks',
    description:
      'Build flexible plans manually or with AI. Break goals into steps, schedule tasks, track completion, and keep daily priorities visible.',
    icon: 'planner',
    accent: 'text-blue-accent',
  },
  {
    title: 'Nutrition and Macros',
    description:
      'Log meals, track calories, protein, carbs, fats, hydration, recipes, recent foods, favorites, barcode scans, and AI photo-based meal estimates.',
    icon: 'nutrition',
    accent: 'text-emerald-accent',
  },
  {
    title: 'Sport Goals',
    description:
      'Set target weight, daily calories, protein, carbs, fats, and activity-based goals that connect across the app.',
    icon: 'goals',
    accent: 'text-yellow-accent',
  },
  {
    title: 'Health and Body Composition',
    description:
      'Connect health data, review recovery signals, and log InBody-style body composition results over time.',
    icon: 'health',
    accent: 'text-rose-accent',
  },
  {
    title: 'Coach Collaboration',
    description:
      'Coaches can create public profiles, add training locations, receive athlete requests, manage clients, review shared nutrition/profile details, and message connected athletes.',
    icon: 'coach',
    accent: 'text-indigo-accent',
  },
];

export const athleteBullets = [
  'Personalized onboarding by sport, training frequency, goals, and role.',
  'Daily dashboard for targets, tasks, plans, and focus items.',
  'Nutrition logging with macros, hydration, recipes, search, scan, and photo estimation.',
  'AI assistant for planning, prioritization, and progress summaries.',
  'Health, recovery, and body composition tracking.',
  'Messaging with coaches and connected people.',
];

export const coachBullets = [
  'Public coach profiles with sports, gym, location, and training places.',
  'Collaboration requests from athletes.',
  'Client list and athlete profile overview.',
  'Shared nutrition and goal visibility where enabled.',
  'Notifications and direct messaging.',
  'AI-assisted planning and PDF export support.',
];

export const appScreens = [
  { title: 'Athlete Dashboard', id: 'dashboard' },
  { title: 'Nutrition & Meals', id: 'nutrition' },
  { title: 'Training Overview', id: 'training' },
  { title: 'CoachSync AI Chat', id: 'ai-chat' },
  { title: 'Planner', id: 'planner' },
  { title: 'Coach Profile / Clients', id: 'coach-profile' },
];

export const trustBullets = [
  'Clear Privacy Policy and Terms of Use.',
  'Account deletion path.',
  'User-controlled integrations.',
  'Avoid medical claims; app is for planning, tracking, and informational support.',
];
